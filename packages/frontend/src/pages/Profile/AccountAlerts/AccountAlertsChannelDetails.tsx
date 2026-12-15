import {
  Badge,
  Button,
  ButtonGroup,
  Field,
  Fieldset,
  Input,
  Label,
  Section,
  Switch,
  Typography,
  useSnackbar,
  DsValidationMessage as ValidationMessage,
  type DsValidationMessageProps as ValidationMessageProps,
} from '@altinn/altinn-components';
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { trackExternalLinkClick } from '../../../analytics/externalLinkClick.ts';
import { useNotificationAddressByOrgNumber } from '../../../api/hooks/useNotificationAddressByOrgNumber.ts';
import { updateNotificationsetting } from '../../../api/queries.ts';
import { createChangePartyAndRedirect, getAccessAMUILink } from '../../../auth';
import { getOrgNo } from '../../../components/PageLayout/Accounts/useAccounts.tsx';
import { QUERY_KEYS } from '../../../constants/queryKeys.ts';
import { useErrorLogger } from '../../../hooks/useErrorLogger.ts';
import type { NotificationAccountsType } from '../NotificationsPage/NotificationsPage.tsx';
import { useProfile } from '../useProfile.tsx';
import styles from './accountAlertsChannelDetails.module.css';
import { type Channel, useIsAlreadyVerified, useVerificationFlow } from './common.ts';
import { isValidEmail } from './email.ts';
import { isValidCountryCodeInput, isValidPhoneNumber, joinPhone, parsePhone } from './phone.ts';
import { VerificationCodeStep } from './VerificationCodeStep.tsx';

export interface AccountAlertsChannelDetailsProps {
  channel: Channel;
  notificationParty?: NotificationAccountsType | null;
}

type ValidationState = 'hint' | 'valid' | 'invalid';

const VALIDATION_COLORS: Record<ValidationState, ValidationMessageProps['color']> = {
  hint: 'info',
  valid: 'success',
  invalid: 'danger',
};

const EMAIL_VALIDATION_MESSAGES: Record<ValidationState, string> = {
  hint: 'profile.account_alerts.email_hint',
  valid: 'profile.account_alerts.email_valid',
  invalid: 'profile.account_alerts.email_invalid',
};

const PHONE_VALIDATION_MESSAGES: Record<ValidationState, string> = {
  hint: 'profile.account_alerts.phone_hint',
  valid: 'profile.account_alerts.phone_valid',
  invalid: 'profile.account_alerts.phone_invalid',
};

const getValidationState = (value: string, touched: boolean, isValid: boolean): ValidationState => {
  if (!value || !touched) return 'hint';
  return isValid ? 'valid' : 'invalid';
};

export const AccountAlertsChannelDetails = ({ channel, notificationParty }: AccountAlertsChannelDetailsProps) => {
  const { user } = useProfile();
  const queryClient = useQueryClient();
  const { openSnackbar } = useSnackbar();
  const { t } = useTranslation();
  const { logError } = useErrorLogger();
  const isAlreadyVerified = useIsAlreadyVerified();
  const {
    isInVerificationFlow,
    setIsInVerificationFlow,
    codeInput,
    setCodeInput,
    codeError,
    setCodeError,
    isSending,
    isConfirming,
    cooldown,
    handleSendCode,
    handleConfirmCode,
  } = useVerificationFlow(channel);
  const isEmail = channel === 'Email';
  const notificationSettings = notificationParty?.notificationSettings;
  const partyUuid = notificationSettings?.partyUuid || notificationParty?.partyUuid || '';
  const isOrganization = notificationParty?.partyType === 'Organization';
  const orgNo = isOrganization ? getOrgNo(notificationParty?.party ?? '') : undefined;
  const { hasAccess: hasCompanyAddressAccess, isLoading: isCompanyAddressAccessLoading } =
    useNotificationAddressByOrgNumber(orgNo);
  const amuiSettingsLink = createChangePartyAndRedirect(partyUuid, `${getAccessAMUILink()}/settings`);
  const persistedValue = isEmail ? notificationSettings?.emailAddress : notificationSettings?.phoneNumber;
  const profileFallback = isEmail ? user?.email : user?.phoneNumber;
  const defaultValue = persistedValue || profileFallback || '';
  const initiallyEnabled = !!persistedValue && defaultValue.length > 0;

  const initialPhone = parsePhone(defaultValue);
  const [enabled, setEnabled] = useState<boolean>(initiallyEnabled);
  const [emailValue, setEmailValue] = useState<string>(isEmail ? defaultValue : '');
  const [countryCode, setCountryCode] = useState<string>(initialPhone.countryCode);
  const [phoneNumberPart, setPhoneNumberPart] = useState<string>(initialPhone.phoneNumber);
  const [emailTouched, setEmailTouched] = useState<boolean>(false);
  const [phoneTouched, setPhoneTouched] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const isBusy = isSaving || isSending;
  const value = isEmail ? emailValue : joinPhone(countryCode, phoneNumberPart);

  const emailState = getValidationState(emailValue, emailTouched, isValidEmail(emailValue));
  const emailValidation = { color: VALIDATION_COLORS[emailState], message: t(EMAIL_VALIDATION_MESSAGES[emailState]) };

  const phoneState = getValidationState(
    phoneNumberPart,
    phoneTouched,
    isValidPhoneNumber(countryCode, phoneNumberPart),
  );
  const phoneValidation = { color: VALIDATION_COLORS[phoneState], message: t(PHONE_VALIDATION_MESSAGES[phoneState]) };

  const verifyLabel = isEmail ? t('profile.account_alerts.verify_email') : t('profile.account_alerts.verify_sms');

  const handleClose = () => {
    document.activeElement?.closest('dialog')?.close();
  };

  const isValidValue =
    !enabled || (isEmail ? isValidEmail(emailValue) : isValidPhoneNumber(countryCode, phoneNumberPart));
  const isVerified = !!value && isAlreadyVerified(value, channel);
  const isValueDirty = value.trim() !== defaultValue.trim();
  const isDirty = (enabled && isValueDirty) || enabled !== initiallyEnabled;
  const needsVerification = enabled && !!value && !isVerified;

  const invalidateQueries = () => {
    void queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.VERIFIED_ADDRESSES] });
    void queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.NOTIFICATION_SETTINGS_FOR_CURRENT_USER] });
  };

  const buildPatch = (next: string | null) => ({
    partyUuid,
    ...(isEmail ? { emailAddress: next } : { phoneNumber: next }),
  });

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isBusy) return;
    const form = e.currentTarget;

    if (!isDirty && !needsVerification) {
      handleClose();
      return;
    }
    if (enabled && !isValidValue) {
      if (isEmail) {
        setEmailTouched(true);
        form.querySelector<HTMLInputElement>('input[name="email"]')?.focus();
      } else {
        setPhoneTouched(true);
        form.querySelector<HTMLInputElement>('input[name="tel"]')?.focus();
      }
      return;
    }
    if (needsVerification) {
      if (isValidValue) void handleSendCode(value);
      else handleClose();
      return;
    }

    setIsSaving(true);
    try {
      const result = await updateNotificationsetting(buildPatch(enabled ? value : null));
      if (result?.updateNotificationSetting?.success) {
        invalidateQueries();
        handleClose();
        openSnackbar({ message: t('profile.account_alerts.snackbar.success'), color: 'company' });
      } else {
        openSnackbar({ message: t('profile.account_alerts.snackbar.error'), color: 'danger' });
      }
    } catch (err) {
      logError(
        err as Error,
        { context: 'AccountAlertsChannelDetails.handleSave', channel, partyUuid },
        'Error updating notification setting',
      );
      openSnackbar({ message: t('profile.account_alerts.snackbar.error'), color: 'danger' });
    } finally {
      setIsSaving(false);
    }
  };

  if (isInVerificationFlow) {
    return (
      <VerificationCodeStep
        channel={channel}
        address={value}
        codeInput={codeInput}
        codeError={codeError}
        isConfirming={isConfirming}
        isSending={isSending}
        resendCooldown={cooldown}
        onCodeChange={(v) => {
          setCodeInput(v);
          setCodeError('');
        }}
        onConfirm={() => handleConfirmCode(value)}
        onResend={() => handleSendCode(value)}
        onCancel={() => setIsInVerificationFlow(false)}
      />
    );
  }

  return (
    <form onSubmit={handleSave}>
      <Section spacing={6}>
        <Fieldset size="sm">
          <Switch
            label={isEmail ? t('profile.account_alerts.notify_email') : t('profile.account_alerts.notify_sms')}
            name={isEmail ? 'emailAlerts' : 'smsAlerts'}
            value={isEmail ? t('profile.account_alerts.switch_email_value') : 'SMS'}
            checked={enabled}
            onChange={() => setEnabled((prev) => !prev)}
          />
          {enabled && isEmail && (
            <Field>
              <Label size="sm" className={styles.hiddenLabel}>
                {t('profile.account_alerts.email_label')}
              </Label>
              <div className={styles.fieldWrapper}>
                <Input
                  name="email"
                  size="sm"
                  value={emailValue}
                  aria-invalid={emailValidation.color === 'danger'}
                  onChange={(e) => {
                    setEmailValue(e.target.value);
                    setEmailTouched(false);
                  }}
                  onBlur={() => setEmailTouched(true)}
                  placeholder={t('profile.account_alerts.email_placeholder')}
                  autoComplete="email"
                />
                {value && (
                  <span data-size="sm" className={styles.badgeOverlay}>
                    <Badge color={isVerified ? 'success' : 'warning'}>
                      {t(
                        isVerified ? 'profile.verification.status_verified' : 'profile.verification.status_unverified',
                      )}
                    </Badge>
                  </span>
                )}
              </div>
              <ValidationMessage data-size="sm" data-color={emailValidation.color}>
                {emailValidation.message}
              </ValidationMessage>
            </Field>
          )}
          {enabled && !isEmail && (
            <Fieldset size="sm">
              <div className={styles.phoneRow}>
                <Field className={styles.countryCodeInput}>
                  <Input
                    name="countryCode"
                    size="sm"
                    value={countryCode}
                    inputMode="tel"
                    autoComplete="tel-country-code"
                    aria-label={t('profile.account_alerts.country_code_label')}
                    aria-invalid={false}
                    onChange={(e) => {
                      const next = e.target.value;
                      if (next === '' || isValidCountryCodeInput(next)) setCountryCode(next || '+');
                    }}
                  />
                </Field>
                <Field className={styles.phoneNumberInput}>
                  <div className={styles.fieldWrapper}>
                    <Input
                      name="tel"
                      size="sm"
                      value={phoneNumberPart}
                      inputMode="tel"
                      autoComplete="tel-national"
                      placeholder={t('profile.account_alerts.phone_placeholder')}
                      aria-label={t('profile.account_alerts.phone_label')}
                      aria-invalid={phoneValidation.color === 'danger'}
                      onChange={(e) => {
                        setPhoneNumberPart(e.target.value.replace(/\D/g, ''));
                        setPhoneTouched(false);
                      }}
                      onBlur={() => setPhoneTouched(true)}
                    />
                    {value && (
                      <span data-size="sm" className={styles.badgeOverlay}>
                        <Badge color={isVerified ? 'success' : 'warning'}>
                          {t(
                            isVerified
                              ? 'profile.verification.status_verified'
                              : 'profile.verification.status_unverified',
                          )}
                        </Badge>
                      </span>
                    )}
                  </div>
                </Field>
              </div>
              <ValidationMessage data-size="sm" data-color={phoneValidation.color}>
                {phoneValidation.message}
              </ValidationMessage>
            </Fieldset>
          )}
        </Fieldset>
        <Typography size="sm">
          <p>
            {t(
              isOrganization
                ? 'profile.notifications.personal_explanation'
                : 'profile.notifications.personal_for_person',
            )}{' '}
            {t(
              isEmail
                ? 'profile.notifications.channel_explanation_email'
                : 'profile.notifications.channel_explanation_sms',
            )}
          </p>
        </Typography>
        {isOrganization && !isCompanyAddressAccessLoading && hasCompanyAddressAccess && (
          <Typography size="sm">
            <p>
              {t('profile.notifications.company_address_part1')}{' '}
              <a
                href={amuiSettingsLink}
                onClick={() => trackExternalLinkClick('access_management', 'notification_settings')}
              >
                {t('profile.notifications.company_address_link')}
              </a>
            </p>
          </Typography>
        )}
        {needsVerification && (
          <Typography size="sm">
            <p>{t('profile.account_alerts.new_addresses_must_verify')}</p>
          </Typography>
        )}
        <ButtonGroup>
          <Button type="submit" variant={needsVerification ? 'tinted' : 'solid'} loading={isBusy}>
            {needsVerification ? verifyLabel : t('profile.account_alerts.save')}
          </Button>
          <Button type="button" variant="outline" onClick={handleClose}>
            {t('word.cancel')}
          </Button>
        </ButtonGroup>
      </Section>
    </form>
  );
};
