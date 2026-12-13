# Applications, reminders and email alerts

## Resolve the correct target

Use current result context when it identifies the user's job. Otherwise read `tracker_list` for applications and reminders or `job_alert_list` for alerts, respecting returned pagination and the tool's supported filters.

| Identifier | Use |
|---|---|
| Returned job identifier | `job_id` in `tracker_add`, `jobs_details` and other job-level operations |
| Returned result occurrence identifier | `result_item_id` in `tracker_add` for the selected search occurrence, when available |
| Each tracked job's `id` from `tracker_list` | `tracked_job_id` for updates, removal and reminders |
| Returned `jobSearchId` or the explicitly supplied saved-search reference | `job_search_id` for alerts; Events requires the saved-search UUID |
| Email alert row `id` | Identify a listed alert; use that alert's current `jobSearchId` to unsubscribe |

Carry identifiers exactly. A job ID, occurrence ID, tracker ID and email-alert ID are not substitutes for the saved search. Ask for disambiguation only when context and reads cannot identify the requested target.

## Save and update an application

For a FoundRole result, use `tracker_add` with the exact job ID and its occurrence ID when returned. If current context already contains a tracked row, use that row's ID for the requested updates; a redundant save is unnecessary. Repeated saves return the existing row, and restoring a previously removed row can retain its earlier status and notes. Check the returned state rather than announcing that every save reset the job to Saved.

Use `tracker_update` with `status` for the application stage and include any other requested edits to supported fields. Take status, sub-status and other controlled values from the live tool schema or description. Each sub-status belongs to one stage. Omit `sub_status` when no clear mapping exists.

`notes` is replacement text. For “add a note,” preserve the known current notes and append the requested information; read them first if they are not available. Omit unrelated fields. Clear a field only on the user's request and using the tool's documented clearing representation. Use only fields exposed by this tool; editing capabilities outside it are not implied.

For a combined request, retain the tracked row returned by the save and pass the requested stage, details and resolved reminder time together in `tracker_update`. Independent, unambiguous changes can proceed while an ambiguous reminder awaits clarification. Confirm the specific completed changes and name the remaining step.

`tracker_remove` removes the application from tracking. Use `tracker_update` to clear a reminder and `job_alert_unsubscribe` to stop an email alert. An application stage records the user's reported progress; a tracker write or an Apply button does not establish submission to an employer.

## Save or analyze a posting found elsewhere

Use `tracker_add` to save it and `jobs_analyze_external` to evaluate it. Pass the original posting source, `company_name`, `title_name`, `location_name` and full available posting text in `description`, including detail already supplied by a partner listing. Do not ask again for source detail already in the conversation or shorten it to a summary before submission.

Populate structured and `client_extraction` fields only from source-backed facts. Keep unsupported fields absent or null as allowed by the schema. Evidence excerpts must occur in the supplied posting text with enough context to support the value. Classify skill requirements from the posting's wording. Do not infer missing salary, visa sponsorship, clearance, work arrangement, education, experience, company facts or benefits. Keep FoundRole company sponsorship history separate from a posting's own visa statement.

## Reminders

Use `tracker_update` with `tracked_job_id` and `reminder_at`, an ISO 8601 timestamp in the future. Resolve relative dates against the user's current date and timezone. Clarify a missing timezone or ambiguous time before setting a reminder.

A new or changed reminder sends a confirmation email with a calendar attachment. Check the returned tracked job's `reminderAt` before confirming it was scheduled. If the user excludes email, explain this behavior before setting or changing a reminder. Offer a host task if the user wants a different notification channel and their client supports it.

To cancel a reminder, pass `reminder_at: ""` and the `tracked_job_id` to `tracker_update`. Check that the returned reminder is cleared. To review reminders in order of when they are due, call `tracker_list` with `active_reminders: true` and follow its pagination.

## Email job alerts

Use `job_alert_subscribe` for a selected saved search, with `job_search_id` and only the delivery/frequency the user requested. Omit unspecified optional preferences and describe the returned alert's actual `frequency` and `delivery`; do not invent “daily” or promise immediate messages. Use schema-declared values. An unavailable fast-delivery request is a validation failure, not a reason to change another setting silently.

FoundRole keeps one active alert per query and place. A request with changed filters, radius or sort can update that existing alert rather than create an independent second one; an already-covering alert can also be reused. Treat the returned alert's `id`, its `jobSearchId`, status and message as authoritative, and explain when the existing alert was updated.

Use `job_alert_list` to resolve an alert when needed. To stop one alert, call `job_alert_unsubscribe` with the current saved-search UUID or composite job ID as `job_search_id`. Use the latest returned association when an alert's search changed. If the user explicitly confirms they want to stop all job alerts, pass `all: true` and `confirm: true` to `job_alert_unsubscribe`. This stops alerts from every subscription source.

Email alerts and host event tasks are independent. Stopping either does not stop the other. A reminder confirmation email is also different from a saved-search email alert. Confirm an email subscription only from a successful result; delivery timing and empty-search behavior remain the server's policy.
