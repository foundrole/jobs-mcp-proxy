# FoundRole

The `foundrole` MCP server connects Gemini CLI to FoundRole's job search, resume tools, application tracker and career guides.

## Signing in

Every call needs a FoundRole account. On first use Gemini CLI opens a browser sign-in. If it does not, run `/mcp auth foundrole`. When `profile_get`, `resume_get` or `job_application_preview` answers that the app has no permission to read the profile and resume, show the person the link from that answer. One press on Allow there gives the permission, and the app stays connected.

## Search and follow up

Use `jobs_search` for explicit criteria. Pass the role title as `query`, the selected employer as `company`, and the qualified place as `location`. Apply constraints the user states as tool arguments. For remote work, pass `remote: true` and the country the person will work from. Report any widening the result describes. When a location needs clarification, use the selected `locationRecovery.options[].location` value and keep the other arguments.

Use `roles_lookup` to clarify the role and `company_lookup` to clarify the employer. Pass the chosen role name or employer `lookupValue` to `jobs_search`. A search leaves the person's saved roles alone. To get the personalized feed, omit `query` and pass the person's filters. A search returns one answer. Use the returned link when the person wants to continue that search on FoundRole.

Pass different roles named at once together in `queries`, up to four, in place of `query`. Use `jobs_new` when the person asks what is new without naming a role. `exclude_companies` leaves employers out of one search; `profile_conditions_save` with `exclude_employers` leaves them out of every later one.

Use the tracker and alert tools for the requested action. `tracker_update` sets or clears follow-up reminders, and `tracker_list` with `active_reminders: true` lists jobs with upcoming reminders. Read current state when it is needed to identify a tracker entry or preserve existing notes. Use `knowledge_search` for FoundRole guidance and cite relevant returned articles. `feedback_send` sends the FoundRole team a message the person asks to send.

## Resume and application workflows

The FoundRole profile can be filled in the conversation: `resumes_upload` saves an attached resume, `resume_text_save` saves resume text, `profile_background_save` saves skills, jobs, education and certificates the person described and confirmed, `profile_role_set` saves the target role, and `profile_conditions_save` saves where they want to work (remote only, hybrid, on-site or any) and the right to work.

Use `resume_check` to explain what hiring software reads. Give it either the original `resume_text` or the selected FoundRole `resume_id`; leaving both out checks the primary upload. Use the returned findings and optional `studioContinuation.url` for the next step in Resume Studio.

Use `job_application_preview` with the exact FoundRole `job_id` for tailoring, fit or a cover-letter starting point. Pass the selected `resume_id` when applicable. Use the returned `continueLabel` and `continueUrl`, and explain before opening that the job will be saved when `savesJobOnOpen` is true.

Read the bundled skills for the full search and resume workflows. Use the live tool schemas and the website links returned by FoundRole.
