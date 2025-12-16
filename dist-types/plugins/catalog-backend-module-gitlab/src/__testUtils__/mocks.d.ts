import { EventParams } from '@backstage/plugin-events-node';
import { GitLabGroup, GitLabProject, GitLabUser } from '../lib/types';
type MockObject = Record<string, any>;
/**
 * General
 */
export declare const apiBaseUrl: string;
export declare const apiBaseUrlSaas: string;
export declare const graphQlBaseUrl = "https://example.com/api/graphql";
export declare const saasGraphQlBaseUrl = "https://gitlab.com/api/graphql";
export declare const groupName: string;
export declare const groupID: number;
export declare const userID: number;
export declare const projectID: number;
/**
 * Endpoints
 */
export declare const paged_endpoint: string;
export declare const some_endpoint: string;
export declare const unhealthy_endpoint = "/unhealthy-endpoint";
/**
 * Integration Configurations
 */
export declare const config_self_managed: MockObject;
export declare const config_saas: MockObject;
export declare const config_no_org_integration: MockObject;
export declare const config_disabled_org_integration: MockObject;
export declare const config_saas_no_group: MockObject;
export declare const config_github_host: MockObject;
export declare const config_single_integration: MockObject;
export declare const config_single_integration_specific_branch: MockObject;
export declare const config_single_integration_group: MockObject;
export declare const config_fallbackBranch_branch: MockObject;
export declare const config_single_integration_skip_forks: MockObject;
export declare const config_single_integration_include_archived: MockObject;
export declare const config_single_integration_exclude_repos: MockObject;
export declare const config_no_schedule: MockObject;
export declare const config_single_integration_project_pattern: MockObject;
export declare const config_no_schedule_integration: MockObject;
export declare const config_unmatched_project_integration: MockObject;
export declare const config_double_integration: MockObject;
export declare const config_org_integration: MockObject;
export declare const config_userPattern_integration: MockObject;
export declare const config_org_integration_saas: MockObject;
export declare const config_org_integration_no_group: MockObject;
export declare const config_org_integration_saas_no_group: MockObject;
export declare const config_org_integration_saas_sched: MockObject;
export declare const config_org_double_integration: MockObject;
export declare const config_org_group_saas: {
    integrations: {
        gitlab: {
            host: string;
            apiBaseUrl: string;
            token: string;
        }[];
    };
    catalog: {
        providers: {
            gitlab: {
                'test-id': {
                    host: string;
                    group: string;
                    orgEnabled: boolean;
                    skipForkedRepos: boolean;
                };
            };
        };
    };
};
export declare const config_org_group_restrictUsers_false_saas: {
    integrations: {
        gitlab: {
            host: string;
            apiBaseUrl: string;
            token: string;
        }[];
    };
    catalog: {
        providers: {
            gitlab: {
                'test-id': {
                    host: string;
                    group: string;
                    orgEnabled: boolean;
                    skipForkedRepos: boolean;
                };
            };
        };
    };
};
export declare const config_org_group_restrictUsers_true_saas: {
    integrations: {
        gitlab: {
            host: string;
            apiBaseUrl: string;
            token: string;
        }[];
    };
    catalog: {
        providers: {
            gitlab: {
                'test-id': {
                    host: string;
                    group: string;
                    restrictUsersToGroup: boolean;
                    orgEnabled: boolean;
                    skipForkedRepos: boolean;
                };
            };
        };
    };
};
export declare const config_org_group_includeUsersWithoutSeat_true_saas: {
    integrations: {
        gitlab: {
            host: string;
            apiBaseUrl: string;
            token: string;
        }[];
    };
    catalog: {
        providers: {
            gitlab: {
                'test-id': {
                    host: string;
                    group: string;
                    orgEnabled: boolean;
                    skipForkedRepos: boolean;
                    includeUsersWithoutSeat: boolean;
                };
            };
        };
    };
};
export declare const config_org_group_selfHosted: {
    integrations: {
        gitlab: {
            host: string;
            apiBaseUrl: string;
            token: string;
        }[];
    };
    catalog: {
        providers: {
            gitlab: {
                'test-id': {
                    host: string;
                    group: string;
                    orgEnabled: boolean;
                    skipForkedRepos: boolean;
                };
            };
        };
    };
};
export declare const config_org_group_restrictUsers_true_selfHosted: {
    integrations: {
        gitlab: {
            host: string;
            apiBaseUrl: string;
            token: string;
        }[];
    };
    catalog: {
        providers: {
            gitlab: {
                'test-id': {
                    host: string;
                    group: string;
                    orgEnabled: boolean;
                    skipForkedRepos: boolean;
                    restrictUsersToGroup: boolean;
                };
            };
        };
    };
};
export declare const config_org_group_with_subgroups_sass: {
    integrations: {
        gitlab: {
            host: string;
            apiBaseUrl: string;
            token: string;
        }[];
    };
    catalog: {
        providers: {
            gitlab: {
                'test-id': {
                    host: string;
                    group: string;
                    orgEnabled: boolean;
                    skipForkedRepos: boolean;
                };
            };
        };
    };
};
export declare const config_groupPatterns_only_noMatch: {
    integrations: {
        gitlab: {
            host: string;
            apiBaseUrl: string;
            token: string;
        }[];
    };
    catalog: {
        providers: {
            gitlab: {
                'test-id': {
                    host: string;
                    groupPattern: string[];
                };
            };
        };
    };
};
export declare const config_groupPatterns_only_Match1Group: {
    integrations: {
        gitlab: {
            host: string;
            apiBaseUrl: string;
            token: string;
        }[];
    };
    catalog: {
        providers: {
            gitlab: {
                'test-id': {
                    host: string;
                    groupPattern: string[];
                };
            };
        };
    };
};
export declare const config_groupPatterns_multiple_matches: {
    integrations: {
        gitlab: {
            host: string;
            apiBaseUrl: string;
            token: string;
        }[];
    };
    catalog: {
        providers: {
            gitlab: {
                'test-id': {
                    host: string;
                    groupPattern: string[];
                };
            };
        };
    };
};
export declare const config_groupPatterns_duplicate_match: {
    integrations: {
        gitlab: {
            host: string;
            apiBaseUrl: string;
            token: string;
        }[];
    };
    catalog: {
        providers: {
            gitlab: {
                'test-id': {
                    host: string;
                    groupPattern: string[];
                };
            };
        };
    };
};
/**
 * GitLab API responses
 */
export declare const all_projects_response: GitLabProject[];
export declare const all_users_response: GitLabUser[];
export declare const all_saas_users_response: MockObject[];
export declare const all_saas_group_with_subgroups_members: MockObject[];
export declare const all_saas_subgroup_1_members: MockObject[];
export declare const all_saas_subgroup_2_members: MockObject[];
export declare const all_groups_response: GitLabGroup[];
export declare const group_with_subgroups_response: GitLabGroup[];
export declare const group_with_parent: MockObject[];
export declare const expectedSaasMember: MockObject[];
export declare const expectedSaasGroup: MockObject[];
export declare const group_destroy_event: EventParams;
export declare const group_destroy_event_unmatched: EventParams;
export declare const group_rename_event: EventParams;
export declare const group_create_event: EventParams;
export declare const group_create_event_unmatched: EventParams;
export declare const user_create_event: EventParams;
export declare const user_destroy_event: EventParams;
export declare const user_add_to_group_event: EventParams;
export declare const user_add_to_group_event_mismatched: EventParams;
export declare const user_remove_from_group_event: EventParams;
export declare const push_add_event: EventParams;
export declare const push_add_event_unmatched_group: EventParams;
export declare const push_add_event_forked: EventParams;
export declare const push_remove_event: EventParams;
export declare const push_modif_event: EventParams;
/**
 * Expected Backstage entities
 */
export declare const expected_location_entities_default_branch: MockObject[];
export declare const expected_location_entities_fallback_branch: MockObject[];
export declare const expected_location_entities_specific_branch: MockObject[];
export declare const expected_location_entities_including_archived: MockObject[];
export declare const expected_added_location_entities: MockObject[];
export declare const expected_removed_location_entities: MockObject[];
export declare const expected_group_entity: MockObject[];
export declare const expected_group_user_entity: MockObject[];
export declare const expected_added_group_entity: MockObject[];
export declare const expected_removed_group_entity: MockObject[];
export declare const expected_transformed_group_entity: MockObject[];
export declare const expected_removed_user_entity: MockObject[];
export declare const expected_single_user_entity: MockObject[];
export declare const expected_single_user_removed_entity: MockObject[];
export declare const expected_full_org_scan_entities: MockObject[];
export declare const expected_full_org_scan_entities_saas: MockObject[];
export declare const expected_full_org_scan_entities_includeUsersWithoutSeat_saas: MockObject[];
export declare const subgroup_saas_users_response: MockObject[];
export declare const expected_subgroup_org_scan_entities_saas: MockObject[];
export declare const expected_full_members_group_org_scan_entities: MockObject[];
export declare const expected_group_members_group_org_scan_entities: MockObject[];
export declare const all_self_hosted_group1_members: MockObject[];
export {};
