# Jobs by FoundRole

**Remote jobs & resume tailoring**

FoundRole is an AI job search and job application tracker. Find jobs near you, remote jobs, work-from-home and part-time jobs from company career pages in any country, with pay against market rates, a ghost-job risk grade, and, for US jobs, visa sponsorship history and E-Verify status. Search several roles at once and ask what is new since your last check. Add your resume or describe your work in the chat for a match score and the skills you're missing, paste any job link to analyze it, compare jobs side by side, and see how hiring software reads your resume with the resume checker. Track applications from Saved to Offered with notes and follow-up reminders, and get daily, weekly, or monthly job alerts.

## What it does

**Search live openings.** Query by job title or skill, location and
distance, salary floor, posting date, full-time or part-time, and remote or on-site
work. Results carry the posting's own facts plus FoundRole's analysis of them. One
request can name up to four roles, and employers the user does not want to see can be
left out of one search or of every later one.

**See what is new.** A request for new jobs that names no role checks the searches the
user ran in the last 30 days and lists only the jobs that arrived after the last check.

**Pick the right role.** When the user's words could mean several roles, FoundRole
lists the matching roles with their open-job counts in the place searched. The user can pick a role for this search or ask to save it for later. FoundRole can also clarify an employer or place.

**Check a posting before applying.** Every result is judged on data the employer
does not provide: how the advertised pay compares with FoundRole's salary
benchmarks, whether the listing shows ghost-job signals, and whether the employer
has a record of sponsoring work visas (H-1B filings, E-Verify enrolment).

**Fill the profile in the chat.** The user attaches a resume, pastes its text or
describes their work in their own words. The saved skills, jobs, education and
certificates are what later searches compare jobs with.

**Match against the profile.** When the signed-in account has skills on its profile,
results carry a personal match score and an explanation of what fits and what is
missing.

**Check how hiring software reads a resume.** A deterministic parse reports what a
typical applicant tracking system extracts — job title, years of experience,
recognized skills, sections and contact channels — and what it loses, as a
readability band with individual findings. It runs on the resume uploaded to the
account or on plain text passed in, and the same input always returns the same
result.

**Preview an application.** For a selected posting and saved resume, FoundRole can suggest a tailoring change, explain evidence of fit or offer a cover-letter starting point. The returned continuation opens the relevant next step on FoundRole.

**Track applications.** A role can be saved to the candidate's tracker board
without leaving the conversation, including roles found elsewhere: given a URL and
the posting details, FoundRole files an external job the same way. Status, notes,
deadlines, salary offered and contacts live on the tracked record.

**Stay on top of it.** Follow-up reminders attach to a tracked job. A standing
search can become an email alert so new matches arrive without asking again.

**Answer career questions.** A knowledge search covers FoundRole's published career
guides and the page that explains how its figures are computed. Naming an employer adds
FoundRole's profile pages of that employer.

**Hear from users.** A user can ask to send the FoundRole team a message from the
conversation.

## Authentication

Every tool requires the user to be signed in. The server speaks OAuth 2.1 with
PKCE (S256) over Streamable HTTP and answers an unauthenticated `initialize` with
HTTP 401 plus a `WWW-Authenticate` challenge pointing at its protected-resource
metadata, so the host can start the sign-in flow on its own.

- Authorization server metadata: `https://www.foundrole.com/.well-known/oauth-authorization-server`
- Protected resource metadata: `https://www.foundrole.com/.well-known/oauth-protected-resource/mcp`
- Scopes: `mcp:tools`, `mcp:resources`

There is no API key to copy and no credential passes through the model. Accounts
are free to create; signing in is the only setup step.

## Known issues and limitations

**Coverage follows employer career sites.** Search runs in every country, but a
place has only the openings its employers publish on their own career sites, so a
small town or country can return few results. Remote roles are matched against the
location scope of the search: a remote job appears for the countries it is open to.

**Personal match scores need skills on the profile.** They come from a resume or from
what the user describes in the chat. A search without a title returns a personalised
feed. If the account has no role, the response may ask what kind of work the user is
looking for. Results can include a profile setup link when more information is needed
to score matches.

**Reading the saved profile and resume needs permission.** Without it the answer carries
a link to a FoundRole page where the user gives the permission with one press. The app
stays connected.

**Screened lists are shortened on free accounts.** Search itself is not gated, and
the screening filters — remote work, visa sponsorship, a salary floor, posting risk,
a minimum match score — run on every account. A free account receives the first
few jobs that pass them plus a count of how many more do; FoundRole Pro returns the
whole screened list. The response names the filters that ran, so a short list is
never silent.

**External jobs are analysed from what is supplied.** For a posting found outside
FoundRole, the analysis works from the URL and posting details passed in. Facts
absent from that text are reported as unknown rather than inferred.

**A search returns one answer.** There is no next page. The answer links to the same
search on the FoundRole website for the rest of the list.

**Ghost-job and salary judgements are estimates.** They are computed from
FoundRole's own data and are decision support, not a guarantee about any employer
or posting.

## Support

- Website: https://www.foundrole.com
- MCP server details: https://www.foundrole.com/ai-search-mcp
- Support: contacts@foundrole.com
- Privacy policy: https://www.foundrole.com/privacy-policy
- Terms of service: https://www.foundrole.com/terms-of-service
