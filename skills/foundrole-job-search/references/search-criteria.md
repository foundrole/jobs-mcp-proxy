# Choose the search criteria

For job requests in another language, pass the role or skills in English as `query`, the original words as `original_query`, and their ISO 639-1 code as `original_language`. Keep the specialty, skills and seniority in both phrases and locations in the location filter.

Use `jobs_search` for the user's explicit criteria. Without `query` it returns the user's personalized feed with the supplied filters. With a `query`, also one that names a role from the profile, it searches the whole catalog by those words. A request to search for a new role leaves saved roles alone. `profile_roles_list` reads explicit saved choices.

Separate the occupation into `query`, the geographic scope into `location`, and the employer into `company`. Put remote work in `remote` along with the location the user named. This keeps the stated geography rather than turning a remote request into a worldwide search.

## Several roles in one request

When the person names different roles at once, pass them together in `queries`, up to four, with the shared place and filters. For “nurse or medical assistant jobs in Texas,” `queries` holds two values, Registered Nurse and Medical Assistant, and `location` is Texas. The answer divides its jobs between the roles, groups them by role and lists each job once. Each role's entry in `roles` carries its own count, notices and link. For roles named in another language, `queries` holds the English roles and `original_queries` the person's own words in the same order. Spellings of one role are one role and go in `query`. A fifth role, or roles with different places or filters, need separate calls.

## What is new since the last check

For “anything new for me today?” call `jobs_new`. It takes no arguments: FoundRole remembers the searches the person made in the chat in the last 30 days and lists only the jobs received after the last check of each one. The answer groups the jobs by search. Each entry in `roles` carries `newSince`, the time of the last check, and `total`, the number of new jobs. A search can be counted without jobs in the list, and its returned continuation opens it on the website. `searchesWithNothingNew` names the searches without new jobs, and `searchesNotChecked` counts the earlier searches left out of this answer. Say so when there are none, without offering older jobs as new.

A request that names a role, place or filter, such as “new nurse jobs in Dallas this week,” is `jobs_search` with `posted_days_ago`. A daily task that watches for new jobs can call `jobs_new` each time.

## Employers the person does not want

`exclude_companies` leaves up to 20 employers out of one search. When the person does not want to see an employer at all, offer to save it: `profile_conditions_save` with `exclude_employers` keeps the list on the account, and later searches leave those employers out. `stop_excluding_employers` takes an employer off the list, and `profile_get` returns the list as `excludedEmployers`. A search that names an employer in `company` or `companies` ignores the saved list. The answer says when saved employers were left out; repeat that when the person asks why an employer is missing.

## An unclear role, employer or place

For “Find remote Ruby Developer jobs at the Northwind I mean in Ontario, Canada, posted within seven days,” the employer and place may need clarification:

1. The full occupation already fits `query`. If the person instead says “Ruby work,” `roles_lookup` with `{"words":"Ruby work","location":"Ontario, Canada"}` can return candidate roles. Confirm the intended title and use the `name` of the selected role in `query`.
2. Use `company_lookup` with `{"query":"Northwind"}` if the employer identity is unclear. Confirm the candidate by its returned domain or use `company_lookup` with the domain supplied by the person. Use the confirmed candidate's exact `lookupValue` in `company`. A missing match does not establish that the company has no jobs.
3. Keep the location qualified. Use `Ontario, Canada` in `location`. If the search returns `options` in `locationRecovery`, the selected option's `location` is the retry value.
4. If the confirmed employer's returned `lookupValue` is `company:northwind-tools`, the search arguments are:

`{"query":"Ruby Developer","location":"Ontario, Canada","company":"company:northwind-tools","remote":true,"posted_days_ago":7}`

Clarification changes only the field being clarified. Keep the other search filters on the retry. An unsupported area, an ambiguous place and an empty successful search describe different outcomes. Present the result and any applicable recovery without guessing a location or changing the employer.
