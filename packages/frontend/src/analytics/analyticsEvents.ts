/**
 * Analytics event name constants for Application Insights tracking
 *
 * Event naming convention: [Category].[Action].[Status]
 * - Category: The main area/component (GUI, Dialog, User, SavedSearch)
 * - Action: The specific action being performed (Click, Move, Language, etc.)
 * - Status: The outcome (Success, Failed) - no "Attempt" events
 */

import { SystemLabel } from 'bff-types-generated';

// GUI Action Events
export const ANALYTICS_EVENTS = {
  // GUI Actions
  GUI_ACTION_CLICK: 'GUI.Action.Click',
  GUI_ACTION_CANCELLED: 'GUI.Action.Cancelled',
  GUI_ACTION_SUCCESS: 'GUI.Action.Success',

  // Dialog Transmissions
  DIALOG_TRANSMISSIONS_EXPAND: 'Dialog.Transmissions.Expand',
  DIALOG_TRANSMISSIONS_COLLAPSE: 'Dialog.Transmissions.Collapse',
  DIALOG_TRANSMISSION_NAVIGATIONAL_ACTION_CLICK: 'Dialog.Transmission.NavigationalAction.Click',

  // Dialog Activity Log
  DIALOG_ACTIVITY_LOG_OPEN: 'Dialog.ActivityLog.Open',
  DIALOG_ACTIVITY_LOG_CLOSE: 'Dialog.ActivityLog.Close',

  // User Actions
  USER_LOGOUT: 'User.Logout',
  USER_LANGUAGE_CHANGE_SUCCESS: 'User.Language.ChangeSuccess',
  PARTY_SWITCH: 'Party.Switch',

  // Dialog Move Actions
  DIALOG_MOVE_TO_INBOX_SUCCESS: 'Dialog.Move.ToInbox.Success',
  DIALOG_MOVE_TO_ARCHIVE_SUCCESS: 'Dialog.Move.ToArchive.Success',
  DIALOG_MOVE_TO_BIN_SUCCESS: 'Dialog.Move.ToBin.Success',
  DIALOG_MOVE_TO_MARKED_AS_UNOPENED_SUCCESS: 'Dialog.Move.ToMarkedAsUnopened.Success',
  DIALOG_MOVE_TO_SENT_SUCCESS: 'Dialog.Move.ToSent.Success',

  // Dialog Forward Actions
  DIALOG_FORWARD_OPEN: 'Dialog.Forward.Open',
  DIALOG_FORWARD_SUBMIT: 'Dialog.Forward.Submit',

  // Saved Search Actions
  SAVED_SEARCH_CREATE_SUCCESS: 'SavedSearch.Create.Success',
  SAVED_SEARCH_DELETE_SUCCESS: 'SavedSearch.Delete.Success',
  SAVED_SEARCH_TITLE_UPDATE_SUCCESS: 'SavedSearch.Title.Update.Success',

  // Inbox Search
  INBOX_SEARCH_SUBMIT: 'Inbox.Search.Submit',
  INBOX_FILTER_CHANGE: 'Inbox.Filter.Change',
  INBOX_SERVICE_FILTER_CLOSE: 'Inbox.ServiceFilter.Close',

  // Inbox Export Actions
  INBOX_EXPORT_DOWNLOAD: 'Inbox.Export.Download',

  // Navigation
  NAVIGATION_EXTERNAL_LINK_CLICK: 'Navigation.ExternalLink.Click',

  // Page
  PAGE_DOM_MISMATCH_RECOVERED: 'Page.DomMismatch.Recovered',
} as const;

// Type for event names (for TypeScript safety)
export type AnalyticsEventName = (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS];

/**
 * Helper function to get the appropriate dialog move event based on target label and outcome
 * @param toLabel - The SystemLabel the dialog is being moved to
 * @returns The appropriate analytics event name
 */
export const getDialogMoveEvent = (toLabel: SystemLabel): AnalyticsEventName => {
  switch (toLabel) {
    case SystemLabel.Default:
      return ANALYTICS_EVENTS.DIALOG_MOVE_TO_INBOX_SUCCESS;
    case SystemLabel.Archive:
      return ANALYTICS_EVENTS.DIALOG_MOVE_TO_ARCHIVE_SUCCESS;
    case SystemLabel.Bin:
      return ANALYTICS_EVENTS.DIALOG_MOVE_TO_BIN_SUCCESS;
    case SystemLabel.MarkedAsUnopened:
      return ANALYTICS_EVENTS.DIALOG_MOVE_TO_MARKED_AS_UNOPENED_SUCCESS;
    case SystemLabel.Sent:
      return ANALYTICS_EVENTS.DIALOG_MOVE_TO_SENT_SUCCESS;
    default:
      return ANALYTICS_EVENTS.DIALOG_MOVE_TO_INBOX_SUCCESS; // fallback
  }
};
