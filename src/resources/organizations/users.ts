// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ProjectsAPI from '../projects';
import { ProjectsPaginatedCursor } from '../projects';
import * as GrantsAPI from './grants';
import * as OrganizationsAPI from './organizations';
import { APIPromise } from '../../core/api-promise';
import { PagePromise, PaginatedCursor, type PaginatedCursorParams } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Users extends APIResource {
  /**
   * Remove users from an organization.
   *
   * @example
   * ```ts
   * await client.organizations.users.delete('member_user_id', {
   *   organization_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * });
   * ```
   */
  delete(memberUserID: string, params: UserDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { organization_id, body } = params;
    return this._client.delete(path`/api/v1/organizations/${organization_id}/users/${memberUserID}`, {
      body: body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Add a user to an organization.
   *
   * @example
   * ```ts
   * const organizationMembers =
   *   await client.organizations.users.add(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       body: [
   *         {
   *           project_ids: [
   *             '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *           ],
   *         },
   *       ],
   *     },
   *   );
   * ```
   */
  add(organizationID: string, params: UserAddParams, options?: RequestOptions): APIPromise<UserAddResponse> {
    const { body } = params;
    return this._client.put(path`/api/v1/organizations/${organizationID}/users`, { body: body, ...options });
  }

  /**
   * Add a user to a project.
   *
   * Deprecated: grant the member a project role with
   * `POST /api/v2/organizations/{organization_id}/grants`, which takes the role
   * explicitly. It returns 409 when they already hold a role on the project (change
   * that grant with `PUT …/grants/{grant_id}`), 404 for someone not yet in the
   * organization (add them first), and 400 for your own access.
   *
   * @deprecated Use `client.organizations.grants.create()` with an explicit role; it returns 409 if they already hold a project role (update that grant instead)
   */
  addToProject(
    userID: string,
    params: UserAddToProjectParams,
    options?: RequestOptions,
  ): APIPromise<unknown> {
    const { organization_id, project_id } = params;
    return this._client.put(path`/api/v1/organizations/${organization_id}/users/${userID}/projects`, {
      query: { project_id },
      ...options,
    });
  }

  /**
   * Assign a role to a user in an organization, optionally limited to some of its
   * projects.
   *
   * Deprecated: to change one role, use
   * `PUT /api/v2/organizations/{organization_id}/grants/{grant_id}` (or
   * `POST …/grants` on a scope where they hold no role). To set everything a member
   * holds, use `PUT …/users/{user_id}/access`, which replaces their project roles
   * too, where this route with no `project_ids` kept them. Both take only `admin`
   * and `viewer_v2`, and return 404 for someone with no access to the organization
   * yet (add them first).
   *
   * @deprecated Use `client.organizations.grants.update()` for a role they hold, `grants.create()` on a scope where they hold none, or `users.setAccess()` to replace everything they hold, project roles included
   */
  assignRole(
    organizationID: string,
    body: UserAssignRoleParams,
    options?: RequestOptions,
  ): APIPromise<OrganizationsAPI.UserOrganizationRole> {
    return this._client.put(path`/api/v1/organizations/${organizationID}/users/roles`, { body, ...options });
  }

  /**
   * Get all users in an organization. Requires a role on the organization, and
   * rejects project-scoped API keys.
   *
   * Deprecated: use `GET /api/v2/organizations/{organization_id}/users`, which is
   * paginated. This one collapses grants to members in memory after reading up to
   * 10,000 of them, so a large organization silently loses members.
   *
   * @deprecated
   */
  listMembers(organizationID: string, options?: RequestOptions): APIPromise<UserListMembersResponse> {
    return this._client.get(path`/api/v1/organizations/${organizationID}/users`, options);
  }

  /**
   * List all projects for a user in an organization. Requires org admin, and rejects
   * project-scoped API keys.
   *
   * Deprecated: use
   * `GET /api/v2/organizations/{organization_id}/users/{user_id}/projects`, which is
   * paginated. To list your own projects, use `GET /api/v2/projects`.
   *
   * @deprecated Use `client.organizations.users.queryProjects()`, which requires org admin; to list your own projects, use `client.projects.list()`
   */
  listProjects(
    userID: string,
    params: UserListProjectsParams,
    options?: RequestOptions,
  ): APIPromise<UserListProjectsResponse> {
    const { organization_id } = params;
    return this._client.get(path`/api/v1/organizations/${organization_id}/users/${userID}/projects`, options);
  }

  /**
   * List the projects a member of this organization can reach, newest first.
   *
   * Requires org admin, and rejects project-scoped API keys. To list your own
   * projects, use `GET /api/v2/projects`.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const project of client.organizations.users.queryProjects(
   *   'user_id',
   *   {
   *     organization_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   },
   * )) {
   *   // ...
   * }
   * ```
   */
  queryProjects(
    userID: string,
    params: UserQueryProjectsParams,
    options?: RequestOptions,
  ): PagePromise<ProjectsPaginatedCursor, ProjectsAPI.Project> {
    const { organization_id, ...query } = params;
    return this._client.getAPIList(
      path`/api/v2/organizations/${organization_id}/users/${userID}/projects`,
      PaginatedCursor<ProjectsAPI.Project>,
      { query, ...options },
    );
  }

  /**
   * Remove a user from a project.
   *
   * Deprecated: find the member's grant on the project with
   * `GET /api/v2/organizations/{organization_id}/grants?user_id=…&project_id=…`,
   * then `DELETE …/grants/{grant_id}`. Deleting a member's last grant returns 409
   * (remove the member instead), and your own grant returns 400.
   *
   * @deprecated Find the grant with `client.organizations.grants.list()`, then call `grants.delete()`; deleting a member's last grant returns 409 (remove the member instead)
   */
  removeFromProject(
    projectID: string,
    params: UserRemoveFromProjectParams,
    options?: RequestOptions,
  ): APIPromise<unknown> {
    const { organization_id, user_id } = params;
    return this._client.delete(
      path`/api/v1/organizations/${organization_id}/users/${user_id}/projects/${projectID}`,
      options,
    );
  }

  /**
   * Set every role a member holds in the organization, replacing the ones they hold
   * now.
   *
   * The changes apply together or not at all. Returns the member's grants
   * afterwards. Needs the `admin` role on the organization: other members get 404,
   * as if it didn't exist, and a project-scoped API key gets 403.
   *
   * @example
   * ```ts
   * const memberAccess =
   *   await client.organizations.users.setAccess('user_id', {
   *     organization_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   });
   * ```
   */
  setAccess(userID: string, params: UserSetAccessParams, options?: RequestOptions): APIPromise<MemberAccess> {
    const { organization_id, ...body } = params;
    return this._client.put(path`/api/v2/organizations/${organization_id}/users/${userID}/access`, {
      body,
      ...options,
    });
  }
}

/**
 * The grants a member holds in an organization after their access was set.
 */
export interface MemberAccess {
  /**
   * The member's grants, newest first: one per role in the request, so at most 1001.
   */
  grants: Array<GrantsAPI.Grant>;

  /**
   * The member's user ID.
   */
  user_id: string;
}

export type UserAddResponse = Array<OrganizationsAPI.OrganizationMember>;

export type UserAddToProjectResponse = unknown;

export type UserListMembersResponse = Array<OrganizationsAPI.OrganizationMember>;

export type UserListProjectsResponse = Array<UserListProjectsResponse.UserListProjectsResponseItem>;

export namespace UserListProjectsResponse {
  /**
   * Schema for a project.
   */
  export interface UserListProjectsResponseItem {
    /**
     * Unique identifier
     */
    id: string;

    name: string;

    /**
     * The Organization ID the project is under.
     */
    organization_id: string;

    /**
     * Creation datetime
     */
    created_at?: string | null;

    /**
     * Whether this project is the default project for the user.
     */
    is_default?: boolean;

    /**
     * Update datetime
     */
    updated_at?: string | null;
  }
}

export type UserRemoveFromProjectResponse = unknown;

export interface UserDeleteParams {
  /**
   * Path param
   */
  organization_id: string;

  /**
   * Body param
   */
  body?: Array<string> | null;
}

export interface UserAddParams {
  body: Array<UserAddParams.Body>;
}

export namespace UserAddParams {
  /**
   * Request to add a user to an organization.
   */
  export interface Body {
    /**
     * The project IDs to add the user to.
     */
    project_ids: Array<string> | null;

    /**
     * The user's email address.
     */
    email?: string | null;

    /**
     * The role to give the user, by name. Set this or `role_id`, not both.
     */
    role?: 'admin' | 'viewer_v2' | null;

    /**
     * The role ID to assign to the user. Deprecated: use `role`, which names the role.
     */
    role_id?: string | null;

    /**
     * The user's ID.
     */
    user_id?: string | null;
  }
}

export interface UserAddToProjectParams {
  /**
   * Path param
   */
  organization_id: string;

  /**
   * Query param
   */
  project_id?: string | null;
}

export interface UserAssignRoleParams {
  /**
   * The organization's ID.
   */
  organization_id: string;

  /**
   * The role's ID.
   */
  role_id: string;

  /**
   * The user's ID.
   */
  user_id: string;

  /**
   * Projects to limit the role to. Empty: organization-wide, per-project roles
   * removed. Omitted: organization-wide, per-project roles kept.
   */
  project_ids?: Array<string> | null;
}

export interface UserListProjectsParams {
  organization_id: string;
}

export interface UserQueryProjectsParams extends PaginatedCursorParams {
  /**
   * Path param
   */
  organization_id: string;

  /**
   * Query param: Include `total_size`, the count of matching items. Adds latency, so
   * leave it off unless you need it.
   */
  include_total?: boolean;

  /**
   * Query param: Filter by an exact project name.
   */
  name?: string | null;
}

export interface UserRemoveFromProjectParams {
  organization_id: string;

  user_id: string;
}

export interface UserSetAccessParams {
  /**
   * Path param
   */
  organization_id: string;

  /**
   * Body param: The member's role on the organization, which covers its projects as
   * the role allows. Omit it to give project roles only.
   */
  organization_role?: 'admin' | 'viewer_v2' | null;

  /**
   * Body param: The member's role on each project, beside any organization role.
   */
  project_roles?: Array<UserSetAccessParams.ProjectRole>;
}

export namespace UserSetAccessParams {
  /**
   * A member's role on one project.
   */
  export interface ProjectRole {
    /**
     * The project's ID.
     */
    project_id: string;

    /**
     * The role on that project.
     */
    role: 'admin' | 'viewer_v2';
  }
}

export declare namespace Users {
  export {
    type MemberAccess as MemberAccess,
    type UserAddResponse as UserAddResponse,
    type UserAddToProjectResponse as UserAddToProjectResponse,
    type UserListMembersResponse as UserListMembersResponse,
    type UserListProjectsResponse as UserListProjectsResponse,
    type UserRemoveFromProjectResponse as UserRemoveFromProjectResponse,
    type UserDeleteParams as UserDeleteParams,
    type UserAddParams as UserAddParams,
    type UserAddToProjectParams as UserAddToProjectParams,
    type UserAssignRoleParams as UserAssignRoleParams,
    type UserListProjectsParams as UserListProjectsParams,
    type UserQueryProjectsParams as UserQueryProjectsParams,
    type UserRemoveFromProjectParams as UserRemoveFromProjectParams,
    type UserSetAccessParams as UserSetAccessParams,
  };
}

export { type ProjectsPaginatedCursor };
