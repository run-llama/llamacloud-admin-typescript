# Organizations

Types:

- <code><a href="./src/resources/organizations/organizations.ts">Organization</a></code>
- <code><a href="./src/resources/organizations/organizations.ts">OrganizationMember</a></code>
- <code><a href="./src/resources/organizations/organizations.ts">Role</a></code>
- <code><a href="./src/resources/organizations/organizations.ts">UsageAndPlan</a></code>
- <code><a href="./src/resources/organizations/organizations.ts">UserOrganizationRole</a></code>

Methods:

- <code title="post /api/v2/organizations">client.organizations.<a href="./src/resources/organizations/organizations.ts">create</a>({ ...params }) -> Organization</code>
- <code title="put /api/v2/organizations/{organization_id}">client.organizations.<a href="./src/resources/organizations/organizations.ts">update</a>(organizationID, { ...params }) -> Organization</code>
- <code title="get /api/v2/organizations">client.organizations.<a href="./src/resources/organizations/organizations.ts">list</a>({ ...params }) -> OrganizationsPaginatedCursor</code>
- <code title="delete /api/v2/organizations/{organization_id}">client.organizations.<a href="./src/resources/organizations/organizations.ts">delete</a>(organizationID) -> void</code>
- <code title="get /api/v2/organizations/{organization_id}">client.organizations.<a href="./src/resources/organizations/organizations.ts">get</a>(organizationID) -> Organization</code>
- <code title="get /api/v1/organizations/{organization_id}/usage">client.organizations.<a href="./src/resources/organizations/organizations.ts">getUsage</a>(organizationID, { ...params }) -> UsageAndPlan</code>

## Users

Types:

- <code><a href="./src/resources/organizations/users.ts">MemberAccess</a></code>
- <code><a href="./src/resources/organizations/users.ts">UserAddResponse</a></code>
- <code><a href="./src/resources/organizations/users.ts">UserAddToProjectResponse</a></code>
- <code><a href="./src/resources/organizations/users.ts">UserListMembersResponse</a></code>
- <code><a href="./src/resources/organizations/users.ts">UserListProjectsResponse</a></code>
- <code><a href="./src/resources/organizations/users.ts">UserRemoveFromProjectResponse</a></code>

Methods:

- <code title="delete /api/v1/organizations/{organization_id}/users/{member_user_id}">client.organizations.users.<a href="./src/resources/organizations/users.ts">delete</a>(memberUserID, [ ...body ]) -> void</code>
- <code title="put /api/v1/organizations/{organization_id}/users">client.organizations.users.<a href="./src/resources/organizations/users.ts">add</a>(organizationID, [ ...body ]) -> UserAddResponse</code>
- <code title="put /api/v1/organizations/{organization_id}/users/{user_id}/projects">client.organizations.users.<a href="./src/resources/organizations/users.ts">addToProject</a>(userID, { ...params }) -> unknown</code>
- <code title="put /api/v1/organizations/{organization_id}/users/roles">client.organizations.users.<a href="./src/resources/organizations/users.ts">assignRole</a>(organizationID, { ...params }) -> UserOrganizationRole</code>
- <code title="get /api/v1/organizations/{organization_id}/users">client.organizations.users.<a href="./src/resources/organizations/users.ts">listMembers</a>(organizationID) -> UserListMembersResponse</code>
- <code title="get /api/v1/organizations/{organization_id}/users/{user_id}/projects">client.organizations.users.<a href="./src/resources/organizations/users.ts">listProjects</a>(userID, { ...params }) -> UserListProjectsResponse</code>
- <code title="get /api/v2/organizations/{organization_id}/users/{user_id}/projects">client.organizations.users.<a href="./src/resources/organizations/users.ts">queryProjects</a>(userID, { ...params }) -> ProjectsPaginatedCursor</code>
- <code title="delete /api/v1/organizations/{organization_id}/users/{user_id}/projects/{project_id}">client.organizations.users.<a href="./src/resources/organizations/users.ts">removeFromProject</a>(projectID, { ...params }) -> unknown</code>
- <code title="put /api/v2/organizations/{organization_id}/users/{user_id}/access">client.organizations.users.<a href="./src/resources/organizations/users.ts">setAccess</a>(userID, { ...params }) -> MemberAccess</code>

## Roles

Types:

- <code><a href="./src/resources/organizations/roles.ts">RoleListResponse</a></code>

Methods:

- <code title="get /api/v1/organizations/{organization_id}/roles">client.organizations.roles.<a href="./src/resources/organizations/roles.ts">list</a>(organizationID) -> RoleListResponse</code>

## Grants

Types:

- <code><a href="./src/resources/organizations/grants.ts">Grant</a></code>
- <code><a href="./src/resources/organizations/grants.ts">InvitePrincipal</a></code>
- <code><a href="./src/resources/organizations/grants.ts">OrganizationScope</a></code>
- <code><a href="./src/resources/organizations/grants.ts">ProjectScope</a></code>
- <code><a href="./src/resources/organizations/grants.ts">UserPrincipal</a></code>

Methods:

- <code title="post /api/v2/organizations/{organization_id}/grants">client.organizations.grants.<a href="./src/resources/organizations/grants.ts">create</a>(organizationID, { ...params }) -> Grant</code>
- <code title="put /api/v2/organizations/{organization_id}/grants/{grant_id}">client.organizations.grants.<a href="./src/resources/organizations/grants.ts">update</a>(grantID, { ...params }) -> Grant</code>
- <code title="get /api/v2/organizations/{organization_id}/grants">client.organizations.grants.<a href="./src/resources/organizations/grants.ts">list</a>(organizationID, { ...params }) -> GrantsPaginatedCursor</code>
- <code title="delete /api/v2/organizations/{organization_id}/grants/{grant_id}">client.organizations.grants.<a href="./src/resources/organizations/grants.ts">delete</a>(grantID, { ...params }) -> void</code>

# Roles

Types:

- <code><a href="./src/resources/roles.ts">RoleDefinition</a></code>
- <code><a href="./src/resources/roles.ts">RoleListResponse</a></code>

Methods:

- <code title="get /api/v2/roles">client.roles.<a href="./src/resources/roles.ts">list</a>() -> RoleListResponse</code>

# Projects

Types:

- <code><a href="./src/resources/projects.ts">Project</a></code>

Methods:

- <code title="post /api/v2/projects">client.projects.<a href="./src/resources/projects.ts">create</a>({ ...params }) -> Project</code>
- <code title="put /api/v2/projects/{project_id}">client.projects.<a href="./src/resources/projects.ts">update</a>(projectID, { ...params }) -> Project</code>
- <code title="get /api/v2/projects">client.projects.<a href="./src/resources/projects.ts">list</a>({ ...params }) -> ProjectsPaginatedCursor</code>
- <code title="delete /api/v2/projects/{project_id}">client.projects.<a href="./src/resources/projects.ts">delete</a>(projectID, { ...params }) -> void</code>
- <code title="get /api/v2/projects/{project_id}">client.projects.<a href="./src/resources/projects.ts">get</a>(projectID, { ...params }) -> Project</code>

# Invites

Types:

- <code><a href="./src/resources/invites.ts">Invite</a></code>
- <code><a href="./src/resources/invites.ts">InviteAcceptResponse</a></code>

Methods:

- <code title="post /api/v2/invites/{invite_id}/accept">client.invites.<a href="./src/resources/invites.ts">accept</a>(inviteID) -> InviteAcceptResponse</code>
- <code title="delete /api/v2/invites/{invite_id}">client.invites.<a href="./src/resources/invites.ts">decline</a>(inviteID) -> void</code>
- <code title="get /api/v2/invites">client.invites.<a href="./src/resources/invites.ts">listMine</a>({ ...params }) -> InvitesPaginatedCursor</code>

# APIKeys

Types:

- <code><a href="./src/resources/api-keys.ts">APIKey</a></code>
- <code><a href="./src/resources/api-keys.ts">APIKeyDeleteResponse</a></code>

Methods:

- <code title="post /api/v1/beta/api-keys">client.apiKeys.<a href="./src/resources/api-keys.ts">create</a>({ ...params }) -> APIKey</code>
- <code title="get /api/v1/beta/api-keys">client.apiKeys.<a href="./src/resources/api-keys.ts">list</a>({ ...params }) -> APIKeysPaginatedCursor</code>
- <code title="delete /api/v1/beta/api-keys/{api_key_id}">client.apiKeys.<a href="./src/resources/api-keys.ts">delete</a>(apiKeyID) -> APIKeyDeleteResponse</code>

# QuotaManagement

Types:

- <code><a href="./src/resources/quota-management.ts">QuotaConfiguration</a></code>

Methods:

- <code title="post /api/v1/beta/quota-management">client.quotaManagement.<a href="./src/resources/quota-management.ts">create</a>({ ...params }) -> QuotaConfiguration</code>
- <code title="get /api/v1/beta/quota-management">client.quotaManagement.<a href="./src/resources/quota-management.ts">list</a>({ ...params }) -> QuotaConfigurationsPaginatedPageNumber</code>
- <code title="delete /api/v1/beta/quota-management/{quota_id}">client.quotaManagement.<a href="./src/resources/quota-management.ts">delete</a>(quotaID, { ...params }) -> void</code>

# Admin

Types:

- <code><a href="./src/resources/admin/admin.ts">AdminGetFilestoresInfoResponse</a></code>
- <code><a href="./src/resources/admin/admin.ts">AdminGetLicenseInfoResponse</a></code>
- <code><a href="./src/resources/admin/admin.ts">AdminGetLlamaextractFeaturesResponse</a></code>
- <code><a href="./src/resources/admin/admin.ts">AdminGetLlmsInfoResponse</a></code>
- <code><a href="./src/resources/admin/admin.ts">AdminGetOcrStatusResponse</a></code>

Methods:

- <code title="get /api/v1/admin/filestores/info">client.admin.<a href="./src/resources/admin/admin.ts">getFilestoresInfo</a>() -> AdminGetFilestoresInfoResponse</code>
- <code title="get /api/v1/admin/license/info">client.admin.<a href="./src/resources/admin/admin.ts">getLicenseInfo</a>({ ...params }) -> AdminGetLicenseInfoResponse</code>
- <code title="get /api/v1/admin/llamaextract/features">client.admin.<a href="./src/resources/admin/admin.ts">getLlamaextractFeatures</a>() -> AdminGetLlamaextractFeaturesResponse</code>
- <code title="get /api/v1/admin/llms/info">client.admin.<a href="./src/resources/admin/admin.ts">getLlmsInfo</a>() -> AdminGetLlmsInfoResponse</code>
- <code title="get /api/v1/admin/ocr/statusz">client.admin.<a href="./src/resources/admin/admin.ts">getOcrStatus</a>() -> AdminGetOcrStatusResponse</code>

## Users

Types:

- <code><a href="./src/resources/admin/users.ts">CustomClaims</a></code>
- <code><a href="./src/resources/admin/users.ts">UserClaims</a></code>

Methods:

- <code title="get /api/v1/admin/users/{user_id}/claims">client.admin.users.<a href="./src/resources/admin/users.ts">getClaims</a>(userID) -> UserClaims</code>
- <code title="patch /api/v1/admin/users/{user_id}/claims">client.admin.users.<a href="./src/resources/admin/users.ts">updateClaims</a>(userID, { ...params }) -> UserClaims</code>

## UsageMetrics

Types:

- <code><a href="./src/resources/admin/usage-metrics.ts">UsageMetricAggregateResponse</a></code>

Methods:

- <code title="get /api/v1/admin/usage-metrics/aggregate">client.admin.usageMetrics.<a href="./src/resources/admin/usage-metrics.ts">aggregate</a>({ ...params }) -> UsageMetricAggregateResponse</code>
