---
title: "CI/CD Documentation"
---
Naming conventions for GitHub Actions:
- `workflow-*.yml`: Reusable workflows
- `ci-cd-*.yml`: Workflows that are triggered by an event
- `dispatch-*.yml`: Workflows that are dispatchable

## CI/CD Flow

### 1. Development & Merge Process

1. **Development**
   - Create feature branch from `main`
   - Follow branch naming convention: `(feat|fix|docs|test|ci|chore|trivial)!?(\\(.*\\))?!?:.*`
   - Create PR against `main`
   - PR title must follow conventional commits format (validated by `ci-cd-pull-request-title.yml`)
   - Get code review and approval
   - Merge to `main`

2. **Main Branch Triggers**  
When code is merged to `main`, two parallel workflows are triggered:

   a. **CI/CD Main** (`ci-cd-main.yml`)
   - Automatically deploys to Test environment (`af.at23.altinn.cloud`)
   - Runs full deployment including:
     - Infrastructure if changed
     - Applications if changed
     - Runs tests
     - Updates dependencies
   - Updates the image tags for `at23` in the manifests repository (see [Manifests repository](#manifests-repository))

   b. **Release Please** (`ci-cd-release-please.yml`)
   - Checks if changes warrant a new release
   - Either:
     - Creates/updates release PR, or
     - Builds and publishes Docker images if release is complete

### 2. Release & Deployment Flow

#### When Release is Created/Published:
Three parallel workflows are triggered:

1. **Production Dry Run** (`ci-cd-prod-dry-run.yml`)
   - Validates production deployment configuration
   - No actual deployment
   - Early warning for potential production issues

2. **Staging Deployment** (`ci-cd-staging.yml`)
   - Deploys to staging (tt02) environment
   - Full deployment including:
     - Infrastructure updates
     - Application deployment
     - Database migrations
     - SDK publishing
     - End-to-end testing

3. **YT01 Deployment** (`ci-cd-yt01.yml`)
   - Deploys to YT01 environment
   - Performance testing environment
   - Full deployment similar to staging

#### Production Deployment
- **Manual Trigger Required** (`ci-cd-prod.yml`)
- Requires specific version input
- Only moves forward: fails if the version is older than the one in production. Use **Deploy Apps (Manual)** to roll back, see [Rollback](../rollback/)
- Accepts hotfix versions like `1.23.4-hotfixabc1234`. A hotfix counts as newer than its base version `1.23.4` and older than the next release
- Full deployment process:
  - Version verification
  - Infrastructure deployment
  - Application deployment
  - Node logger publishing
  - Version tracking updates

### 3. Environment Flow
```
Development → Main Branch → Test → [YT01 + Staging] → Production
                           ↑         ↑                  ↑
                    Auto deploy    Auto deploy    Manual deploy
                    on merge       on release      with version
```

### 4. Environment Purposes

- **Test**: Automatic deployment target for all changes merged to main
- **YT01**: Performance test environment, automatically updated with releases
- **Staging (tt02)**: Pre-production verification, automatically updated with releases
- **Production**: Production environment, requires manual deployment trigger

### 5. Manual Control Options

Available manual workflows for all environments:
- `dispatch-deploy-infrastructure.yml` (**Deploy Infrastructure (Manual)**): Infrastructure deployment
- `dispatch-deploy-apps.yml` (**Deploy Apps (Manual)**): Application deployment
- `dispatch-build-hotfix-prod.yml` (**Build Production Hotfix Release**): Builds a production hotfix outside the normal release flow, see [Production hotfix](#production-hotfix)

#### Using `dispatch-deploy-apps.yml`

The `dispatch-deploy-apps.yml` workflow is responsible for deploying applications. To trigger this workflow:

1. Navigate to the Actions tab in the GitHub repository.
2. Select the `Deploy Apps (Manual)` workflow.
3. Click on "Run workflow".
4. Fill in the required inputs:
   - **environment**: Choose the target environment (`test`, `yt01`, `staging`, or `prod`).
   - **version**: Specify the version to deploy. Could be git tag or a docker-tag published in packages.
   - **runMigration** (optional): Indicate whether to run database migrations (`true` or `false`).

This workflow will handle the deployment of applications based on the specified parameters, ensuring that the correct version is deployed to the chosen environment.

The image comes from `version`, but the Bicep templates come from the branch or tag selected under "Use workflow from". Select the tag `v<version>` there if the templates must match the version you deploy. This workflow does not update the manifests repository.

#### Using `dispatch-deploy-infrastructure.yml`

The `dispatch-deploy-infrastructure.yml` workflow is used for deploying infrastructure components. To use this workflow:

1. Go to the Actions tab in the GitHub repository.
2. Select the `Deploy Infrastructure (Manual)` workflow.
3. Click on "Run workflow".
4. Provide the necessary inputs:
   - **environment**: Select the environment you wish to deploy to (`test`, `yt01`, `staging`, or `prod`).
   - **version**: Enter the version to deploy, which should correspond to a git tag. (e.g., `1.23.4`).

This workflow facilitates the deployment of infrastructure to the specified environment, using the version details provided.

#### Production hotfix

Release images are only built when release-please creates a release on `main`, so a normal release ships everything merged since the last one.
**Build Production Hotfix Release** (`dispatch-build-hotfix-prod.yml`) ships a fix on top of the release running in production instead. It skips test, staging and yt01, but the deploy itself still goes through **CI/CD Production**, so the manifests repository, the stored version, issue tagging and Slack and Swarmia reporting work as usual.
It follows the hotfix workflow in [Altinn/dialogporten](https://github.com/Altinn/dialogporten/blob/main/docs/CI-CD.md#out-of-band-deploys).

1. Cut a branch named `hotfix/<name>` from the release tag running in production, add the fix and push it:
   ```bash
   git switch -c hotfix/<name> v<prod version>
   git cherry-pick <fix commit>
   git push -u origin hotfix/<name>
   ```
   Branching from the tag rather than `main` keeps unreleased work out of the hotfix.
2. Run **Build Production Hotfix Release** from `main` with **ref** = `hotfix/<name>`.
   GitHub only lists a workflow under "Run workflow" for a branch that contains it, and a branch cut from an older tag may not, so the workflow runs from `main` and takes the branch as input.
   It builds and pushes the images, then creates the tag `v<prod version>-hotfix<short sha>` and a GitHub prerelease. The run summary shows the version.
   It fails if the branch is not named `hotfix/*`, does not contain the tag of its `package.json` version, has no commits on top of it, contains commits from `main` that are not in that release, or already has a tag or images for the version.
3. Optionally deploy the version to staging first with **Deploy Apps (Manual)**, using the workflow from the tag `v<hotfix version>`. The next release overwrites it there.
4. Run **CI/CD Production** with the hotfix version, e.g. `1.23.4-hotfixabc1234`.
5. Make sure the fix is on `main` as well, or the next release drops it.

To roll back a hotfix, use **Deploy Apps (Manual)** with the previous version, see [Rollback](../rollback/). CI/CD Production refuses to go from a hotfix back to its base version.

#### Application deploy order

All pipelines that deploy applications to Azure Container Apps, including **Deploy Apps (Manual)**, use `workflow-deploy-apps.yml`. It runs the migration job (when enabled), then deploys the BFF, then the frontend. The frontend deploy starts only after the new BFF revision is healthy. If the BFF deploy fails or times out, the frontend is not deployed, so a new frontend never runs against an old BFF.

#### Manifests repository

Besides deploying to Azure Container Apps, the event-driven pipelines (`ci-cd-main.yml` → `at23`, `ci-cd-staging.yml` → `tt02`, `ci-cd-yt01.yml` → `yt01` and `ci-cd-prod.yml` → `prod`) send an `update_all_image_tags` event to `altinn/dialogporten-frontend-manifests` with the deployed image tag (`workflow-dispatch-update-manifests.yml`). The event is only sent when the pipeline detects application changes. The manual workflows above do not send it.

For rolling back a release, see [Rollback](../rollback/).


### 6. Version Management

- Release-please manages versioning based on conventional commits
- Versions are tracked in GitHub environment variables
- Separate tracking for infrastructure and applications
- The README shows the app version deployed to test, staging, YT01 and production as badges, green when the latest run succeeded and red when it failed. Each event-triggered pipeline ends with `workflow-update-deploy-badge.yml`, which draws the badge with shields.io and stores it on the `badges` branch
- Docker images tagged with release versions
- SDK and schema packages versioned with releases

[Release Please](https://github.com/googleapis/release-please-action) is used to create releases, generate changelog and bumping version numbers.

`CHANGELOG.md` and `version.txt` are automatically updated and should not be changed manually.

### 7. Deployment Lag Monitoring

To ensure timely production deployments and maintain deployment cadence, an automated deployment lag monitoring system tracks when production deployments are falling behind staging deployments.

#### How It Works
- **Automatic Monitoring**: Runs daily at 9:00 AM UTC (11:00 AM CET)
- **Manual Trigger**: Can be triggered manually via GitHub Actions
- **Slack Notifications**: Sends alerts when production is significantly behind staging

#### Notification Triggers
A Slack notification is sent when any of these conditions are met:
- More than 2 days since last production deployment AND more than 1 release behind
- More than 7 days since last production deployment (regardless of release count)  
- More than 5 releases behind (regardless of time)

#### Severity Levels
- 🟢 **LOW**: < 7 days AND < 5 releases behind
- 🟡 **MEDIUM**: 7-14 days OR 5-10 releases behind
- 🔴 **HIGH**: > 14 days OR > 10 releases behind

#### Notification Details
Slack notifications include:
- Current staging and production versions
- Number of releases production is behind
- Days since last production deployment
- Recent commits not yet in production
- Quick action buttons for viewing differences and deploying

For detailed configuration and customization options, see [Deployment Lag Monitoring Documentation](../deployment-lag-monitoring/).

### 8. Visual Workflow

![Deployment process](deploy-process.svg)
