---
name: foundrole-resume-workflows
description: Use FoundRole to review a saved profile or resume, save a resume or a described work background to the profile, preview tailoring for a job, check evidence of job fit, explain a resume parser result, or start a cover letter grounded in saved experience.
---

# FoundRole resume and application workflows

| Request | Tool |
|---|---|
| Read the career profile on the account | `profile_get` with no arguments |
| Read the actual saved resume text | `resume_get` with an optional `resume_id` |
| Preview a tailoring improvement for a specific job | `job_application_preview` with `workflow: "tailoring"` |
| See which saved evidence supports fit for a specific job | `job_application_preview` with `workflow: "fit"` |
| Get a cover-letter starting point for a specific job | `job_application_preview` with `workflow: "cover_letter"` |
| Explain what a resume parser read or missed | `resume_check` |
| Save an attached resume file to the account | `resumes_upload` |
| Save resume text from the conversation to the account | `resume_text_save` with the full `resume_text` |
| Save what the person tells about their work, without a resume | `profile_background_save` |
| Save where the person wants to work (remote only, hybrid, on-site or any), the right to work, a need for sponsorship or employers the person does not want to see | `profile_conditions_save` |

## Fill the profile in the conversation

An empty or thin profile can be filled here, without a visit to the website, when these save tools are exposed in the session. The first uploaded resume on the account is the shortest way: it fills experience, education, skills and role in one step, and replaces an imported LinkedIn profile. A later resume is saved beside it and leaves the profile as it is; the save says so, and the person can use the new one for the profile from the returned link. When the resume is already in the conversation, ask once whether to save it to their FoundRole account, and pass its text unchanged.

Without a resume, two questions are enough:

1. **Their work so far.** Ask one open question: what they do now and did before, where and when, what they use at work, what they studied, and which certificates or licences they hold. They answer in their own words, in any order. Turn the answer into a short list: skills, jobs with employer and dates, education, certificates, total years and level. Show the list, ask whether it is right and may be saved, and after a yes pass all of it in one `profile_background_save` call.
2. **What they look for.** Ask which role they want, whether only remote jobs suit them, and, for jobs in the US or the UK, whether they have the right to work there or need an employer's sponsorship. `profile_role_set` saves the role they pick from `roles_lookup`, and `profile_conditions_save` saves the rest. What they already named in a search needs only a confirmation.

List only what the person said. Leave out an employer, date or degree they did not name instead of guessing it. A tool or task from their story can stand in the list as a skill for them to confirm. A skill from a job posting, or one guessed from a job title alone, is not theirs until they confirm it. Contact details, pay, citizenship, security clearance, age, gender and health are not part of these questions. When the person answers only a part, save that part and go on with the jobs.

A saved resume is read in the background, so its status can be processing right after the save. `profile_background_save` returns `skillsNeeded`, `roleNeeded` and `yearsNeeded`: name what is still missing, or say the profile is ready and offer to search for jobs that fit it. Skills in `ownSkills` are kept in the person's own words and are not compared with jobs, and `notSaved` names what was refused and why.

## Choose the resume and posting

Use the exact `id` returned by `jobs_search` as `job_id` in an application preview, and pass `resume_id` for a specific saved version. Without `resume_id` these tools use the account's primary or only resume, or return version choices. If `resume_get` returns `nextOffset`, continue with the returned resume's `id` as `resume_id`, the returned `revision`, and `nextOffset` as `offset`. A `restart` status means the saved text or requested page changed. A processing state means the upload is still being read.

If `profile_get`, `resume_get` or `job_application_preview` answers that the app has no permission to read the profile and resume, show the person the link from that answer. It opens a FoundRole page where one press on Allow gives the permission, and the app stays connected. After the person says it is done, repeat the same call. If the resume or posting is unavailable, ask for the intended source. When no evidence or requirement is returned, say what is missing. A gap in the saved evidence is not proof the person lacks the skill.

## Explain the preview

An application preview can return `requirement`, `resumeEvidence`, `evidenceGap` and `guidance`. Use those returned fields. Tailoring offers a specific change or clarification, fit describes the evidence that supports the requirement, and a cover-letter starting point uses the evidence the tool returned. Fit does not establish eligibility or predict a hiring decision.

When the response has a continuation, present it with `continueLabel`. If `savesJobOnOpen` is true, opening it saves the posting to the tracker. The preview itself only reads. The user chooses whether to open the continuation.

For parsing, `resume_check` takes `resume_id` for an owned resume or `resume_text` for text supplied in the conversation. With neither argument it checks the primary upload. Explain its `band`, the returned `findings` and their fixes, and `parsedAs` when present. A returned parser or Studio report can open the same saved upload. Keep the parsing result separate from job fit and writing quality.
