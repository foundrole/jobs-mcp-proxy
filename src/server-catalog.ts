import type { ServerCatalog } from "./server-catalog-types.js";

export const SERVER_CATALOG: ServerCatalog = {
  prompts: {
    prompts: [
      {
        name: "analyze_external_job",
        title: "Analyze a job from another site",
        description:
          "Analyze a job found outside FoundRole for resume fit, missing skills, salary, H-1B history, E-Verify, and ghost-job signals from its posting details.",
        arguments: [
          {
            name: "url",
            description: "Direct posting URL of the external job",
            required: true,
          },
          {
            name: "details",
            description:
              "Posting text or key details already available for the job",
            required: false,
          },
        ],
      },
      {
        name: "check_my_resume",
        title: "Check my resume",
        description:
          "Check how well hiring software reads the user's resume and what a typical parser loses.",
      },
      {
        name: "compare_jobs",
        title: "Compare jobs",
        description:
          "Compare two to four FoundRole or previously analyzed jobs by fit, compensation, sponsorship signals, location, and risk, and recommend where to apply first.",
        arguments: [
          {
            name: "focus",
            description:
              "What matters most in the comparison (e.g. compensation, visa sponsorship, remote)",
            required: false,
          },
        ],
      },
      {
        name: "create_job_alert",
        title: "Create an email job alert",
        description:
          "Create a recurring FoundRole email job alert for a role, location, and frequency so new matching roles arrive over time.",
        arguments: [
          {
            name: "role",
            description: "The full job title or role to receive alerts for",
            required: true,
          },
          {
            name: "location",
            description: "City, region, or country for the alert",
            required: false,
          },
          {
            name: "frequency",
            description:
              "How often to receive the alert: daily, weekly, monthly",
            required: false,
          },
        ],
      },
      {
        name: "explore_career_knowledge",
        title: "Explore career guides",
        description:
          "Answer a career or job-search question (visa, resume, salary, interview, relocation) from FoundRole's published guidance articles.",
        arguments: [
          {
            name: "question",
            description: "The career or job-search question to answer",
            required: true,
          },
        ],
      },
      {
        name: "find_jobs_for_me",
        title: "Find jobs for me",
        description:
          "Search FoundRole for jobs matching a role, location, and seniority, rendered as a ranked shortlist.",
        arguments: [
          {
            name: "role",
            description:
              'The full job title or role (e.g. "Senior Ruby Developer", not just "Ruby")',
            required: true,
          },
          {
            name: "location",
            description: "City, region, or country to search in",
            required: false,
          },
          {
            name: "seniority",
            description:
              "Seniority level (intern, junior, mid, senior, staff, principal, team_lead, manager, senior_manager, director, vp, c_level)",
            required: false,
          },
          {
            name: "remote",
            description: 'Restrict to remote roles: "true" or "false"',
            required: false,
          },
        ],
      },
      {
        name: "learn_about_foundrole",
        title: "Learn about a FoundRole feature",
        description:
          "Explain a FoundRole capability (job tracker, H1B salary data, AI job search) from FoundRole's published articles and its methodology page.",
        arguments: [
          {
            name: "question",
            description: "What the user wants to know about FoundRole",
            required: true,
          },
        ],
      },
      {
        name: "prepare_for_interview",
        title: "Prepare for an interview",
        description:
          "Build an interview-prep brief for a company and role: compensation expectations, company facts, sponsorship signals, and questions to ask.",
        arguments: [
          {
            name: "company",
            description: "The company you are interviewing with",
            required: true,
          },
          {
            name: "role",
            description: "The full job title or role being interviewed for",
            required: false,
          },
          {
            name: "location",
            description: "City, region, or country of the role",
            required: false,
          },
        ],
      },
      {
        name: "research_company",
        title: "Research a company",
        description:
          "Research an employer using FoundRole's company profile page, related guidance articles, and its live openings.",
        arguments: [
          {
            name: "company",
            description: "The company name to research",
            required: true,
          },
          {
            name: "focus",
            description:
              "An optional angle to focus on (culture, interviews, visa sponsorship, salaries)",
            required: false,
          },
        ],
      },
      {
        name: "review_my_applications",
        title: "Review my applications",
        description:
          "Review the user's tracked job applications with their deadlines and reminders, and turn them into a prioritised action plan.",
      },
      {
        name: "save_and_track_job",
        title: "Save and track a job",
        description:
          "Save a job to the FoundRole tracker and optionally set an application-deadline reminder, resolving the job from the current result context.",
        arguments: [
          {
            name: "job",
            description:
              "The job to save (title, company, or ordinal from the current results)",
            required: true,
          },
          {
            name: "reminder",
            description:
              "When to be reminded about the application (e.g. the deadline date)",
            required: false,
          },
        ],
      },
      {
        name: "what_can_foundrole_do",
        title: "What FoundRole can do",
        description:
          "Quick-start overview for a new user: what the FoundRole connector can do and what to try first.",
      },
    ],
  },
  resources: {
    resources: [
      {
        name: "about",
        title: "About FoundRole",
        uri: "foundrole://about",
        description:
          "What FoundRole is, the tools it exposes, and how to use them effectively.",
        mimeType: "text/markdown",
      },
      {
        name: "tracker",
        title: "Tracked applications",
        uri: "foundrole://tracker",
        description:
          "Snapshot of the authenticated user's tracked job applications as Markdown.",
        mimeType: "text/markdown",
      },
      {
        name: "jobs_search_ui",
        title: "Job search results view",
        uri: "ui://foundrole/jobs-search",
        description:
          "MCP Apps widget that renders job-search results as a card grid.",
        mimeType: "text/html;profile=mcp-app",
      },
      {
        name: "jobs_details_ui",
        title: "Job details view",
        uri: "ui://foundrole/jobs-details",
        description:
          "MCP Apps widget that renders a single job detail as a card.",
        mimeType: "text/html;profile=mcp-app",
      },
      {
        name: "jobs_analysis_ui",
        title: "Job analysis and comparison view",
        uri: "ui://foundrole/jobs-analysis",
        description:
          "MCP Apps widget that renders external-job analysis and side-by-side job comparisons.",
        mimeType: "text/html;profile=mcp-app",
      },
      {
        name: "tracker_list_ui",
        title: "Tracked jobs view",
        uri: "ui://foundrole/tracker-list",
        description:
          "MCP Apps widget that renders the user's tracked jobs as a status-grouped list.",
        mimeType: "text/html;profile=mcp-app",
      },
      {
        name: "job_alerts_list_ui",
        title: "Job alerts view",
        uri: "ui://foundrole/job-alerts",
        description:
          "MCP Apps widget that renders the user's job alerts with frequency and unsubscribe controls.",
        mimeType: "text/html;profile=mcp-app",
      },
      {
        name: "resume_check_ui",
        title: "Resume check view",
        uri: "ui://foundrole/resume-check",
        description:
          "MCP Apps widget that renders the resume ATS-readability check: band, parsed facts, findings, and the Resume Studio link.",
        mimeType: "text/html;profile=mcp-app",
      },
      {
        name: "skill://foundrole-job-search/SKILL.md",
        title: "Foundrole job search: SKILL.md",
        uri: "skill://foundrole-job-search/SKILL.md",
        mimeType: "application/octet-stream",
        size: 6195,
      },
      {
        name: "skill://foundrole-job-search/agents/openai.yaml",
        title: "Foundrole job search: agents/openai.yaml",
        uri: "skill://foundrole-job-search/agents/openai.yaml",
        mimeType: "text/yaml",
        size: 435,
      },
      {
        name: "skill://foundrole-job-search/references/app-capabilities.md",
        title: "Foundrole job search: references/app-capabilities.md",
        uri: "skill://foundrole-job-search/references/app-capabilities.md",
        mimeType: "application/octet-stream",
        size: 4390,
      },
      {
        name: "skill://foundrole-job-search/references/application-management.md",
        title: "Foundrole job search: references/application-management.md",
        uri: "skill://foundrole-job-search/references/application-management.md",
        mimeType: "application/octet-stream",
        size: 6246,
      },
      {
        name: "skill://foundrole-job-search/references/monitoring.md",
        title: "Foundrole job search: references/monitoring.md",
        uri: "skill://foundrole-job-search/references/monitoring.md",
        mimeType: "application/octet-stream",
        size: 7337,
      },
      {
        name: "skill://foundrole-job-search/references/profile-recommendations.md",
        title: "Foundrole job search: references/profile-recommendations.md",
        uri: "skill://foundrole-job-search/references/profile-recommendations.md",
        mimeType: "application/octet-stream",
        size: 3370,
      },
      {
        name: "skill://foundrole-job-search/references/search-criteria.md",
        title: "Foundrole job search: references/search-criteria.md",
        uri: "skill://foundrole-job-search/references/search-criteria.md",
        mimeType: "application/octet-stream",
        size: 4723,
      },
      {
        name: "skill://foundrole-job-search/references/search-recovery.md",
        title: "Foundrole job search: references/search-recovery.md",
        uri: "skill://foundrole-job-search/references/search-recovery.md",
        mimeType: "application/octet-stream",
        size: 2661,
      },
      {
        name: "skill://foundrole-resume-check/SKILL.md",
        title: "Foundrole resume check: SKILL.md",
        uri: "skill://foundrole-resume-check/SKILL.md",
        mimeType: "application/octet-stream",
        size: 5817,
      },
      {
        name: "skill://foundrole-resume-check/agents/openai.yaml",
        title: "Foundrole resume check: agents/openai.yaml",
        uri: "skill://foundrole-resume-check/agents/openai.yaml",
        mimeType: "text/yaml",
        size: 407,
      },
      {
        name: "skill://foundrole-resume-workflows/SKILL.md",
        title: "Foundrole resume workflows: SKILL.md",
        uri: "skill://foundrole-resume-workflows/SKILL.md",
        mimeType: "application/octet-stream",
        size: 5950,
      },
      {
        name: "skill://foundrole-resume-workflows/agents/openai.yaml",
        title: "Foundrole resume workflows: agents/openai.yaml",
        uri: "skill://foundrole-resume-workflows/agents/openai.yaml",
        mimeType: "text/yaml",
        size: 398,
      },
    ],
  },
  resourceTemplates: {
    resourceTemplates: [
      {
        name: "job",
        title: "Job posting",
        uriTemplate: "foundrole://job/{id}",
        description:
          "Full detail of a FoundRole job posting as Markdown, addressable by job id.",
        mimeType: "text/markdown",
      },
    ],
  },
  tools: {
    tools: [
      {
        name: "tracker_list",
        title: "List tracked jobs",
        description:
          "Lists the user's tracked jobs with optional filtering and pagination.\n\n**Input:**\n- `status`: Filter by status (saved, applied, interviewing, offered, archived)\n- `active_reminders`: Only tracked jobs with a reminder, ordered by the soonest reminder\n- `limit`: Number of results per page (default 20, max 50)\n- `offset`: Number of results to skip (default 0)\n\n**Output:**\nReturns a list of tracked jobs with pagination info. Jobs that wait on the person carry `needsAction` and come\nfirst; `needsActionCount` is how many there are across all pages. A tracked FoundRole job's\n`job.estimatedSalary` is FoundRole's pay estimate; the response attributes it once, in\n`figureSources`: `source` (FoundRole), `methodologyUrl` (the FoundRole page that\nexplains how it is computed) and the estimate's `basis`, whose posting count is each job's\nestimatedSalary.sampleSize and whose match is each job's estimatedSalary.basedOn.\n\nEach tracked job carries `daysSinceApplied`, the whole days since its applied date in the user's time\nzone. A job still at the applied status also carries `followUpDay`: the latest follow-up point it has\nreached (7, 14 and 21 days after applying), null before the first one. `appliedDateUnknown` is\ntrue for a job at the applied status with no stored applied date, unless the person said they do not\nremember it: FoundRole never fills that date in by itself, it comes from the person, and tracker_update\nstores it in `applied_at` or, when they do not remember it, in `applied_date_declined`. FoundRole never moves or\narchives a tracked job by itself.\n",
        inputSchema: {
          type: "object",
          properties: {
            status: {
              type: "string",
              description:
                "Filter by status: saved, applied, interviewing, offered, archived",
            },
            active_reminders: {
              type: "boolean",
              description:
                "Jobs with active reminders, ordered by soonest reminder first",
            },
            limit: {
              type: "integer",
              description: "Number of results per page (default 20, max 50)",
              minimum: 1,
              maximum: 50,
            },
            offset: {
              type: "integer",
              description: "Number of results to skip (default 0)",
              minimum: 0,
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            trackedJob: {
              type: "object",
              properties: {
                id: {
                  type: "string",
                },
                status: {
                  type: "string",
                },
                subStatus: {
                  type: ["string", "null"],
                },
                stage: {
                  type: "string",
                  enum: [
                    "saved",
                    "applied",
                    "replies",
                    "interviews",
                    "archive",
                  ],
                  description:
                    "Column of the FoundRole tracker this job stands in.",
                },
                interviewAt: {
                  type: ["string", "null"],
                  description:
                    "Interview date of a job at the interviewing status, past dates included.",
                },
                declinedAt: {
                  type: ["string", "null"],
                  description:
                    "When a job the employer declined was moved to that state.",
                },
                closed: {
                  type: "boolean",
                  description: "True when the employer has closed the posting.",
                },
                notes: {
                  type: ["string", "null"],
                },
                isStarred: {
                  type: "boolean",
                },
                deadline: {
                  type: ["string", "null"],
                  description:
                    "Last day to apply: a plain date, or a moment when a time is stored.",
                },
                salaryOffered: {
                  type: ["number", "null"],
                },
                salaryOfferedType: {
                  type: ["string", "null"],
                },
                reminderAt: {
                  type: ["string", "null"],
                },
                appliedAt: {
                  type: ["string", "null"],
                },
                createdAt: {
                  type: ["string", "null"],
                },
                updatedAt: {
                  type: ["string", "null"],
                },
                tags: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                },
                contacts: {
                  type: "array",
                  items: {
                    type: "object",
                  },
                },
                trackable: {
                  type: ["object", "null"],
                },
                appliedDateUnknown: {
                  type: "boolean",
                  description:
                    "True for a job at the applied status with no stored applied date, unless the person said they do not remember it. FoundRole never fills that date in by itself; it comes from the person and tracker_update stores it in applied_at, or records in applied_date_declined that they do not remember it.",
                },
                daysSinceApplied: {
                  type: ["integer", "null"],
                  description:
                    "Whole days since the applied date, counted in the user's time zone; null without an applied date.",
                },
                followUpDay: {
                  type: ["integer", "null"],
                  enum: [7, 14, 21, null],
                  description:
                    "Latest follow-up point, in days after applying, that a job still at the applied status has reached; null before the first point and for every other status. FoundRole never moves or archives a job by itself.",
                },
              },
              required: ["id"],
            },
            trackedJobs: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  id: {
                    type: "string",
                  },
                  status: {
                    type: "string",
                  },
                  subStatus: {
                    type: ["string", "null"],
                  },
                  stage: {
                    type: "string",
                    enum: [
                      "saved",
                      "applied",
                      "replies",
                      "interviews",
                      "archive",
                    ],
                    description:
                      "Column of the FoundRole tracker this job stands in.",
                  },
                  interviewAt: {
                    type: ["string", "null"],
                    description:
                      "Interview date of a job at the interviewing status, past dates included.",
                  },
                  declinedAt: {
                    type: ["string", "null"],
                    description:
                      "When a job the employer declined was moved to that state.",
                  },
                  closed: {
                    type: "boolean",
                    description:
                      "True when the employer has closed the posting.",
                  },
                  notes: {
                    type: ["string", "null"],
                  },
                  isStarred: {
                    type: "boolean",
                  },
                  deadline: {
                    type: ["string", "null"],
                    description:
                      "Last day to apply: a plain date, or a moment when a time is stored.",
                  },
                  salaryOffered: {
                    type: ["number", "null"],
                  },
                  salaryOfferedType: {
                    type: ["string", "null"],
                  },
                  reminderAt: {
                    type: ["string", "null"],
                  },
                  appliedAt: {
                    type: ["string", "null"],
                  },
                  createdAt: {
                    type: ["string", "null"],
                  },
                  updatedAt: {
                    type: ["string", "null"],
                  },
                  tags: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  contacts: {
                    type: "array",
                    items: {
                      type: "object",
                    },
                  },
                  trackable: {
                    type: ["object", "null"],
                  },
                  appliedDateUnknown: {
                    type: "boolean",
                    description:
                      "True for a job at the applied status with no stored applied date, unless the person said they do not remember it. FoundRole never fills that date in by itself; it comes from the person and tracker_update stores it in applied_at, or records in applied_date_declined that they do not remember it.",
                  },
                  daysSinceApplied: {
                    type: ["integer", "null"],
                    description:
                      "Whole days since the applied date, counted in the user's time zone; null without an applied date.",
                  },
                  followUpDay: {
                    type: ["integer", "null"],
                    enum: [7, 14, 21, null],
                    description:
                      "Latest follow-up point, in days after applying, that a job still at the applied status has reached; null before the first point and for every other status. FoundRole never moves or archives a job by itself.",
                  },
                  needsAction: {
                    type: "boolean",
                    description:
                      "True when the job waits on the person: a saved job that closes within a week, an application with no reply that is due a follow-up, or an interview with no date or a past date. These jobs come first in the list.",
                  },
                  job: {
                    type: ["object", "null"],
                  },
                },
                required: ["id"],
              },
            },
            statusOrder: {
              type: "array",
              items: {
                type: "string",
              },
            },
            subStatusOrder: {
              type: "object",
            },
            totalCount: {
              type: "integer",
            },
            needsActionCount: {
              type: "integer",
            },
            hasMore: {
              type: "boolean",
            },
            trackerWebUrl: {
              type: "string",
            },
            listFilters: {
              type: "object",
              properties: {
                status: {
                  type: "string",
                },
                activeReminders: {
                  type: "boolean",
                },
                limit: {
                  type: "integer",
                },
                offset: {
                  type: "integer",
                },
              },
            },
            figureSources: {
              type: ["object", "null"],
              properties: {
                source: {
                  type: "string",
                  enum: ["FoundRole"],
                },
                methodologyUrl: {
                  type: "string",
                },
                estimatedSalary: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                  },
                },
                ghostScore: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                  },
                },
                visaRecords: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                    falseMeans: {
                      type: "string",
                    },
                  },
                },
              },
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: false,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "tracker_add",
        title: "Save a job to the tracker",
        description:
          "Saves one posting to the user's tracker. A FoundRole search result is identified by its job_id\nand optional result_item_id. A posting found elsewhere is identified by its direct URL,\ncompany_name, title_name, location_name and description. Both shapes accept an initial status,\nsub-status and notes.\n\nExternal postings can include optional salary, employment, education and other structured facts\nfrom the source. FoundRole extracts missing facts from the description and stores validated\nevidence from client_extraction separately.\n\nReturns the tracked job with its details. Repeated saves return the existing tracked job. A job\nthat was previously removed from the tracker is restored with its earlier status and notes.\n",
        inputSchema: {
          type: "object",
          properties: {
            url: {
              type: "string",
              description:
                "Direct URL of the specific job posting; a company homepage is invalid",
            },
            company_name: {
              type: "string",
              description: "Company name from the posting",
            },
            title_name: {
              type: "string",
              description: "Job title from the posting",
            },
            location_name: {
              type: "string",
              description:
                "Location text from the posting, including Remote when stated",
            },
            description: {
              type: "string",
              description:
                "Complete posting text available in the conversation; a source summary is valid only when no fuller posting text is available",
            },
            posted_at: {
              type: ["string", "null"],
              format: "date-time",
              description:
                "Posting date as ISO 8601, when the source states it",
            },
            salary_min_value: {
              type: ["number", "null"],
              description: "Salary range minimum, when stated",
            },
            salary_max_value: {
              type: ["number", "null"],
              description: "Salary range maximum, when stated",
            },
            salary_value: {
              type: ["number", "null"],
              description:
                "Single salary amount, when the posting gives one figure instead of a range",
            },
            salary_type: {
              type: ["string", "null"],
              enum: [null, "year", "month", "week", "day", "hour"],
              description: "Salary period: year, month, week, day, hour",
            },
            salary_currency: {
              type: ["string", "null"],
              description: "ISO 4217 salary currency code, when stated",
            },
            employment_type: {
              type: ["array", "null"],
              items: {
                type: "string",
                enum: [
                  "full_time",
                  "part_time",
                  "contractor",
                  "temporary",
                  "intern",
                  "volunteer",
                  "per_diem",
                  "other",
                ],
              },
              description:
                "Employment types: full_time, part_time, contractor, temporary, intern, volunteer, per_diem, other",
            },
            work_location_type: {
              type: ["string", "null"],
              enum: [null, "on_site", "remote", "hybrid"],
              description: "Work arrangement: on_site, remote, hybrid",
            },
            education_requirements: {
              type: ["array", "null"],
              items: {
                type: "string",
                enum: [
                  "no_requirements",
                  "high_school",
                  "associate_degree",
                  "bachelor_degree",
                  "professional_certificate",
                  "postgraduate_degree",
                ],
              },
              description:
                "Education requirements: no_requirements, high_school, associate_degree, bachelor_degree, professional_certificate, postgraduate_degree",
            },
            experience_months: {
              type: ["integer", "null"],
              description:
                "Minimum required experience in months, when stated as a requirement",
            },
            preferred_experience_months: {
              type: ["integer", "null"],
              description:
                "Preferred or nice-to-have experience in months, when the posting only prefers it",
            },
            client_extraction: {
              type: ["object", "null"],
              properties: {
                skills: {
                  type: ["array", "null"],
                  maxItems: 50,
                  items: {
                    type: "object",
                    properties: {
                      value: {
                        type: "string",
                        minLength: 1,
                        maxLength: 255,
                      },
                      evidence: {
                        type: "string",
                        minLength: 8,
                        maxLength: 500,
                      },
                      importance: {
                        type: "string",
                        enum: ["required", "preferred", "mentioned"],
                      },
                    },
                    required: ["value", "evidence", "importance"],
                    additionalProperties: false,
                  },
                },
                tech_stack: {
                  type: ["array", "null"],
                  maxItems: 30,
                  items: {
                    type: "object",
                    properties: {
                      value: {
                        type: "string",
                        minLength: 1,
                        maxLength: 255,
                      },
                      evidence: {
                        type: "string",
                        minLength: 8,
                        maxLength: 500,
                      },
                    },
                    required: ["value", "evidence"],
                    additionalProperties: false,
                  },
                },
                benefits: {
                  type: ["array", "null"],
                  maxItems: 30,
                  items: {
                    type: "object",
                    properties: {
                      value: {
                        type: "string",
                        minLength: 1,
                        maxLength: 255,
                      },
                      evidence: {
                        type: "string",
                        minLength: 8,
                        maxLength: 500,
                      },
                    },
                    required: ["value", "evidence"],
                    additionalProperties: false,
                  },
                },
                bonuses: {
                  type: ["array", "null"],
                  maxItems: 20,
                  items: {
                    type: "object",
                    properties: {
                      value: {
                        type: "string",
                        minLength: 1,
                        maxLength: 255,
                      },
                      evidence: {
                        type: "string",
                        minLength: 8,
                        maxLength: 500,
                      },
                    },
                    required: ["value", "evidence"],
                    additionalProperties: false,
                  },
                },
                seniority: {
                  type: ["object", "null"],
                  properties: {
                    value: {
                      type: "string",
                      minLength: 1,
                      maxLength: 255,
                    },
                    evidence: {
                      type: "string",
                      minLength: 8,
                      maxLength: 500,
                    },
                  },
                  required: ["value", "evidence"],
                  additionalProperties: false,
                },
                industry: {
                  type: ["object", "null"],
                  properties: {
                    value: {
                      type: "string",
                      minLength: 1,
                      maxLength: 255,
                    },
                    evidence: {
                      type: "string",
                      minLength: 8,
                      maxLength: 500,
                    },
                  },
                  required: ["value", "evidence"],
                  additionalProperties: false,
                },
                management: {
                  type: ["object", "null"],
                  properties: {
                    value: {
                      type: "boolean",
                    },
                    evidence: {
                      type: "string",
                      minLength: 8,
                      maxLength: 500,
                    },
                  },
                  required: ["value", "evidence"],
                  additionalProperties: false,
                },
                security_clearance: {
                  type: ["object", "null"],
                  properties: {
                    value: {
                      type: "boolean",
                    },
                    evidence: {
                      type: "string",
                      minLength: 8,
                      maxLength: 500,
                    },
                  },
                  required: ["value", "evidence"],
                  additionalProperties: false,
                },
                visa_sponsorship: {
                  type: ["object", "null"],
                  properties: {
                    value: {
                      type: "string",
                      enum: ["offered", "not_offered", "conditional"],
                    },
                    evidence: {
                      type: "string",
                      minLength: 8,
                      maxLength: 500,
                    },
                  },
                  required: ["value", "evidence"],
                  additionalProperties: false,
                },
                remote_scope: {
                  type: ["object", "null"],
                  properties: {
                    value: {
                      type: "string",
                      minLength: 1,
                      maxLength: 255,
                    },
                    evidence: {
                      type: "string",
                      minLength: 8,
                      maxLength: 500,
                    },
                  },
                  required: ["value", "evidence"],
                  additionalProperties: false,
                },
              },
              additionalProperties: false,
              description:
                "Evidence-backed facts extracted by the client model from the posting; non-null evidence is a short source excerpt rather than an inference. Fields absent from the source are omitted or null.",
            },
            job_id: {
              type: "string",
              description: "The job ID from jobs_search results",
            },
            result_item_id: {
              type: "string",
              description:
                "The result occurrence ID returned with the selected job",
            },
            status: {
              type: "string",
              description:
                "Initial tracking status: saved, applied, interviewing, offered, archived",
            },
            sub_status: {
              type: "string",
              description:
                "Sub-status within the main status, valid only for that status — saved: interested, researching_company, preparing_application, ready_to_apply; applied: application_submitted, followed_up; interviewing: interview_scheduled, phone_screen, technical, onsite, final_round, pending_feedback; offered: negotiating, considering, offer_received, accepted; archived: ghosted, rejected_by_company, withdrawn_by_candidate, not_interested, employed_by_this_company, employed_by_another_company",
            },
            notes: {
              type: "string",
              description: "Notes about this job",
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            trackedJob: {
              type: "object",
              properties: {
                id: {
                  type: "string",
                },
                status: {
                  type: "string",
                },
                subStatus: {
                  type: ["string", "null"],
                },
                stage: {
                  type: "string",
                  enum: [
                    "saved",
                    "applied",
                    "replies",
                    "interviews",
                    "archive",
                  ],
                  description:
                    "Column of the FoundRole tracker this job stands in.",
                },
                interviewAt: {
                  type: ["string", "null"],
                  description:
                    "Interview date of a job at the interviewing status, past dates included.",
                },
                declinedAt: {
                  type: ["string", "null"],
                  description:
                    "When a job the employer declined was moved to that state.",
                },
                closed: {
                  type: "boolean",
                  description: "True when the employer has closed the posting.",
                },
                notes: {
                  type: ["string", "null"],
                },
                isStarred: {
                  type: "boolean",
                },
                deadline: {
                  type: ["string", "null"],
                  description:
                    "Last day to apply: a plain date, or a moment when a time is stored.",
                },
                salaryOffered: {
                  type: ["number", "null"],
                },
                salaryOfferedType: {
                  type: ["string", "null"],
                },
                reminderAt: {
                  type: ["string", "null"],
                },
                appliedAt: {
                  type: ["string", "null"],
                },
                createdAt: {
                  type: ["string", "null"],
                },
                updatedAt: {
                  type: ["string", "null"],
                },
                tags: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                },
                contacts: {
                  type: "array",
                  items: {
                    type: "object",
                  },
                },
                trackable: {
                  type: ["object", "null"],
                },
                appliedDateUnknown: {
                  type: "boolean",
                  description:
                    "True for a job at the applied status with no stored applied date, unless the person said they do not remember it. FoundRole never fills that date in by itself; it comes from the person and tracker_update stores it in applied_at, or records in applied_date_declined that they do not remember it.",
                },
                daysSinceApplied: {
                  type: ["integer", "null"],
                  description:
                    "Whole days since the applied date, counted in the user's time zone; null without an applied date.",
                },
                followUpDay: {
                  type: ["integer", "null"],
                  enum: [7, 14, 21, null],
                  description:
                    "Latest follow-up point, in days after applying, that a job still at the applied status has reached; null before the first point and for every other status. FoundRole never moves or archives a job by itself.",
                },
              },
              required: ["id"],
            },
            trackedJobs: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  id: {
                    type: "string",
                  },
                  status: {
                    type: "string",
                  },
                  subStatus: {
                    type: ["string", "null"],
                  },
                  stage: {
                    type: "string",
                    enum: [
                      "saved",
                      "applied",
                      "replies",
                      "interviews",
                      "archive",
                    ],
                    description:
                      "Column of the FoundRole tracker this job stands in.",
                  },
                  interviewAt: {
                    type: ["string", "null"],
                    description:
                      "Interview date of a job at the interviewing status, past dates included.",
                  },
                  declinedAt: {
                    type: ["string", "null"],
                    description:
                      "When a job the employer declined was moved to that state.",
                  },
                  closed: {
                    type: "boolean",
                    description:
                      "True when the employer has closed the posting.",
                  },
                  notes: {
                    type: ["string", "null"],
                  },
                  isStarred: {
                    type: "boolean",
                  },
                  deadline: {
                    type: ["string", "null"],
                    description:
                      "Last day to apply: a plain date, or a moment when a time is stored.",
                  },
                  salaryOffered: {
                    type: ["number", "null"],
                  },
                  salaryOfferedType: {
                    type: ["string", "null"],
                  },
                  reminderAt: {
                    type: ["string", "null"],
                  },
                  appliedAt: {
                    type: ["string", "null"],
                  },
                  createdAt: {
                    type: ["string", "null"],
                  },
                  updatedAt: {
                    type: ["string", "null"],
                  },
                  tags: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  contacts: {
                    type: "array",
                    items: {
                      type: "object",
                    },
                  },
                  trackable: {
                    type: ["object", "null"],
                  },
                  appliedDateUnknown: {
                    type: "boolean",
                    description:
                      "True for a job at the applied status with no stored applied date, unless the person said they do not remember it. FoundRole never fills that date in by itself; it comes from the person and tracker_update stores it in applied_at, or records in applied_date_declined that they do not remember it.",
                  },
                  daysSinceApplied: {
                    type: ["integer", "null"],
                    description:
                      "Whole days since the applied date, counted in the user's time zone; null without an applied date.",
                  },
                  followUpDay: {
                    type: ["integer", "null"],
                    enum: [7, 14, 21, null],
                    description:
                      "Latest follow-up point, in days after applying, that a job still at the applied status has reached; null before the first point and for every other status. FoundRole never moves or archives a job by itself.",
                  },
                  needsAction: {
                    type: "boolean",
                    description:
                      "True when the job waits on the person: a saved job that closes within a week, an application with no reply that is due a follow-up, or an interview with no date or a past date. These jobs come first in the list.",
                  },
                  job: {
                    type: ["object", "null"],
                  },
                },
                required: ["id"],
              },
            },
            statusOrder: {
              type: "array",
              items: {
                type: "string",
              },
            },
            subStatusOrder: {
              type: "object",
            },
            totalCount: {
              type: "integer",
            },
            needsActionCount: {
              type: "integer",
            },
            hasMore: {
              type: "boolean",
            },
            trackerWebUrl: {
              type: "string",
            },
            listFilters: {
              type: "object",
              properties: {
                status: {
                  type: "string",
                },
                activeReminders: {
                  type: "boolean",
                },
                limit: {
                  type: "integer",
                },
                offset: {
                  type: "integer",
                },
              },
            },
            figureSources: {
              type: ["object", "null"],
              properties: {
                source: {
                  type: "string",
                  enum: ["FoundRole"],
                },
                methodologyUrl: {
                  type: "string",
                },
                estimatedSalary: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                  },
                },
                ghostScore: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                  },
                },
                visaRecords: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                    falseMeans: {
                      type: "string",
                    },
                  },
                },
              },
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "tracker_update",
        title: "Update a tracked job",
        description:
          'Edits a tracked job\'s application stage, notes, applied date, deadline, salary, tags and follow-up reminder.\nA new or changed reminder sends a confirmation email with an attached calendar event.\n\n**Input:**\n- `tracked_job_id`: The tracked job ID — `trackedJobs[].id` from tracker_list output, distinct from `trackable.id` and `job.id` (required)\n- `status`: Application stage (saved, applied, interviewing, offered, archived)\n- `sub_status`: Sub-status within the main status, valid only for that status — saved: interested, researching_company, preparing_application, ready_to_apply; applied: application_submitted, followed_up; interviewing: interview_scheduled, phone_screen, technical, onsite, final_round, pending_feedback; offered: negotiating, considering, offer_received, accepted; archived: ghosted, rejected_by_company, withdrawn_by_candidate, not_interested, employed_by_this_company, employed_by_another_company\n- `notes`: Updated notes\n- `applied_at`: The day the person applied, as they stated it: an ISO 8601 date or datetime, e.g. "2025-03-10" (a date without a time is read in the user\'s time zone; a future date is rejected; empty clears it). It is the value behind `appliedDateUnknown` in tracker_list output.\n- `applied_date_declined`: True when the person said they do not remember when they applied; FoundRole then stops listing the application as having no applied date (`appliedDateUnknown`). False takes that back. Saving `applied_at` takes it back too.\n- `deadline`: Deadline date (ISO 8601 format)\n- `salary_offered`: Salary amount\n- `salary_offered_type`: Salary type: year, month, week, day, hour\n- `tags`: Comma-separated tags (e.g., "remote,startup,tech")\n- `reminder_at`: Reminder date/time in ISO 8601 format, e.g. "2025-03-15T10:00:00Z" (must be in the future, or empty to clear)\n\n**Output:**\nReturns the updated tracked job.\n',
        inputSchema: {
          type: "object",
          properties: {
            tracked_job_id: {
              type: "string",
              description:
                "The tracked job ID — `trackedJobs[].id` from tracker_list output, distinct from `trackable.id` and `job.id` (required)",
            },
            status: {
              type: "string",
              description:
                "Application stage: saved, applied, interviewing, offered, archived",
            },
            sub_status: {
              type: "string",
              description:
                "Sub-status within the main status, valid only for that status — saved: interested, researching_company, preparing_application, ready_to_apply; applied: application_submitted, followed_up; interviewing: interview_scheduled, phone_screen, technical, onsite, final_round, pending_feedback; offered: negotiating, considering, offer_received, accepted; archived: ghosted, rejected_by_company, withdrawn_by_candidate, not_interested, employed_by_this_company, employed_by_another_company",
            },
            notes: {
              type: "string",
              description: "Notes about this job",
            },
            applied_at: {
              type: "string",
              description:
                'The day the person applied, as they stated it: an ISO 8601 date or datetime, e.g. "2025-03-10" (a date without a time is read in the user\'s time zone; a future date is rejected; empty clears it). It is the value behind `appliedDateUnknown` in tracker_list output.',
            },
            applied_date_declined: {
              type: "boolean",
              description:
                "True when the person said they do not remember when they applied; FoundRole then stops listing the application as having no applied date (`appliedDateUnknown`). False takes that back. Saving `applied_at` takes it back too.",
            },
            deadline: {
              type: "string",
              description: "Deadline date in ISO 8601 format",
            },
            salary_offered: {
              type: "number",
              description: "Salary amount",
            },
            salary_offered_type: {
              type: "string",
              description: "Salary type: year, month, week, day, hour",
            },
            tags: {
              type: "string",
              description: 'Comma-separated tags (e.g., "remote,startup,tech")',
            },
            reminder_at: {
              type: "string",
              description:
                'ISO 8601 datetime, e.g. "2025-03-15T10:00:00Z" (must be in the future, or empty to clear)',
            },
          },
          required: ["tracked_job_id"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            trackedJob: {
              type: "object",
              properties: {
                id: {
                  type: "string",
                },
                status: {
                  type: "string",
                },
                subStatus: {
                  type: ["string", "null"],
                },
                stage: {
                  type: "string",
                  enum: [
                    "saved",
                    "applied",
                    "replies",
                    "interviews",
                    "archive",
                  ],
                  description:
                    "Column of the FoundRole tracker this job stands in.",
                },
                interviewAt: {
                  type: ["string", "null"],
                  description:
                    "Interview date of a job at the interviewing status, past dates included.",
                },
                declinedAt: {
                  type: ["string", "null"],
                  description:
                    "When a job the employer declined was moved to that state.",
                },
                closed: {
                  type: "boolean",
                  description: "True when the employer has closed the posting.",
                },
                notes: {
                  type: ["string", "null"],
                },
                isStarred: {
                  type: "boolean",
                },
                deadline: {
                  type: ["string", "null"],
                  description:
                    "Last day to apply: a plain date, or a moment when a time is stored.",
                },
                salaryOffered: {
                  type: ["number", "null"],
                },
                salaryOfferedType: {
                  type: ["string", "null"],
                },
                reminderAt: {
                  type: ["string", "null"],
                },
                appliedAt: {
                  type: ["string", "null"],
                },
                createdAt: {
                  type: ["string", "null"],
                },
                updatedAt: {
                  type: ["string", "null"],
                },
                tags: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                },
                contacts: {
                  type: "array",
                  items: {
                    type: "object",
                  },
                },
                trackable: {
                  type: ["object", "null"],
                },
                appliedDateUnknown: {
                  type: "boolean",
                  description:
                    "True for a job at the applied status with no stored applied date, unless the person said they do not remember it. FoundRole never fills that date in by itself; it comes from the person and tracker_update stores it in applied_at, or records in applied_date_declined that they do not remember it.",
                },
                daysSinceApplied: {
                  type: ["integer", "null"],
                  description:
                    "Whole days since the applied date, counted in the user's time zone; null without an applied date.",
                },
                followUpDay: {
                  type: ["integer", "null"],
                  enum: [7, 14, 21, null],
                  description:
                    "Latest follow-up point, in days after applying, that a job still at the applied status has reached; null before the first point and for every other status. FoundRole never moves or archives a job by itself.",
                },
              },
              required: ["id"],
            },
            trackedJobs: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  id: {
                    type: "string",
                  },
                  status: {
                    type: "string",
                  },
                  subStatus: {
                    type: ["string", "null"],
                  },
                  stage: {
                    type: "string",
                    enum: [
                      "saved",
                      "applied",
                      "replies",
                      "interviews",
                      "archive",
                    ],
                    description:
                      "Column of the FoundRole tracker this job stands in.",
                  },
                  interviewAt: {
                    type: ["string", "null"],
                    description:
                      "Interview date of a job at the interviewing status, past dates included.",
                  },
                  declinedAt: {
                    type: ["string", "null"],
                    description:
                      "When a job the employer declined was moved to that state.",
                  },
                  closed: {
                    type: "boolean",
                    description:
                      "True when the employer has closed the posting.",
                  },
                  notes: {
                    type: ["string", "null"],
                  },
                  isStarred: {
                    type: "boolean",
                  },
                  deadline: {
                    type: ["string", "null"],
                    description:
                      "Last day to apply: a plain date, or a moment when a time is stored.",
                  },
                  salaryOffered: {
                    type: ["number", "null"],
                  },
                  salaryOfferedType: {
                    type: ["string", "null"],
                  },
                  reminderAt: {
                    type: ["string", "null"],
                  },
                  appliedAt: {
                    type: ["string", "null"],
                  },
                  createdAt: {
                    type: ["string", "null"],
                  },
                  updatedAt: {
                    type: ["string", "null"],
                  },
                  tags: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  contacts: {
                    type: "array",
                    items: {
                      type: "object",
                    },
                  },
                  trackable: {
                    type: ["object", "null"],
                  },
                  appliedDateUnknown: {
                    type: "boolean",
                    description:
                      "True for a job at the applied status with no stored applied date, unless the person said they do not remember it. FoundRole never fills that date in by itself; it comes from the person and tracker_update stores it in applied_at, or records in applied_date_declined that they do not remember it.",
                  },
                  daysSinceApplied: {
                    type: ["integer", "null"],
                    description:
                      "Whole days since the applied date, counted in the user's time zone; null without an applied date.",
                  },
                  followUpDay: {
                    type: ["integer", "null"],
                    enum: [7, 14, 21, null],
                    description:
                      "Latest follow-up point, in days after applying, that a job still at the applied status has reached; null before the first point and for every other status. FoundRole never moves or archives a job by itself.",
                  },
                  needsAction: {
                    type: "boolean",
                    description:
                      "True when the job waits on the person: a saved job that closes within a week, an application with no reply that is due a follow-up, or an interview with no date or a past date. These jobs come first in the list.",
                  },
                  job: {
                    type: ["object", "null"],
                  },
                },
                required: ["id"],
              },
            },
            statusOrder: {
              type: "array",
              items: {
                type: "string",
              },
            },
            subStatusOrder: {
              type: "object",
            },
            totalCount: {
              type: "integer",
            },
            needsActionCount: {
              type: "integer",
            },
            hasMore: {
              type: "boolean",
            },
            trackerWebUrl: {
              type: "string",
            },
            listFilters: {
              type: "object",
              properties: {
                status: {
                  type: "string",
                },
                activeReminders: {
                  type: "boolean",
                },
                limit: {
                  type: "integer",
                },
                offset: {
                  type: "integer",
                },
              },
            },
            figureSources: {
              type: ["object", "null"],
              properties: {
                source: {
                  type: "string",
                  enum: ["FoundRole"],
                },
                methodologyUrl: {
                  type: "string",
                },
                estimatedSalary: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                  },
                },
                ghostScore: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                  },
                },
                visaRecords: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                    falseMeans: {
                      type: "string",
                    },
                  },
                },
              },
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: true,
          idempotentHint: false,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "tracker_remove",
        title: "Remove a job from the tracker",
        description:
          "Removes a job from the user's job tracker.\n\n**Input:**\n- `tracked_job_id`: The tracked job ID — `trackedJobs[].id` from tracker_list output, distinct from `trackable.id` and `job.id` (required)\n\n**Output:**\nConfirms the job was removed from tracking.\n",
        inputSchema: {
          type: "object",
          properties: {
            tracked_job_id: {
              type: "string",
              description:
                "The tracked job ID — `trackedJobs[].id` from tracker_list output, distinct from `trackable.id` and `job.id` (required)",
            },
          },
          required: ["tracked_job_id"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            trackedJob: {
              type: "object",
              properties: {
                id: {
                  type: "string",
                },
                status: {
                  type: "string",
                },
                subStatus: {
                  type: ["string", "null"],
                },
                stage: {
                  type: "string",
                  enum: [
                    "saved",
                    "applied",
                    "replies",
                    "interviews",
                    "archive",
                  ],
                  description:
                    "Column of the FoundRole tracker this job stands in.",
                },
                interviewAt: {
                  type: ["string", "null"],
                  description:
                    "Interview date of a job at the interviewing status, past dates included.",
                },
                declinedAt: {
                  type: ["string", "null"],
                  description:
                    "When a job the employer declined was moved to that state.",
                },
                closed: {
                  type: "boolean",
                  description: "True when the employer has closed the posting.",
                },
                notes: {
                  type: ["string", "null"],
                },
                isStarred: {
                  type: "boolean",
                },
                deadline: {
                  type: ["string", "null"],
                  description:
                    "Last day to apply: a plain date, or a moment when a time is stored.",
                },
                salaryOffered: {
                  type: ["number", "null"],
                },
                salaryOfferedType: {
                  type: ["string", "null"],
                },
                reminderAt: {
                  type: ["string", "null"],
                },
                appliedAt: {
                  type: ["string", "null"],
                },
                createdAt: {
                  type: ["string", "null"],
                },
                updatedAt: {
                  type: ["string", "null"],
                },
                tags: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                },
                contacts: {
                  type: "array",
                  items: {
                    type: "object",
                  },
                },
                trackable: {
                  type: ["object", "null"],
                },
                appliedDateUnknown: {
                  type: "boolean",
                  description:
                    "True for a job at the applied status with no stored applied date, unless the person said they do not remember it. FoundRole never fills that date in by itself; it comes from the person and tracker_update stores it in applied_at, or records in applied_date_declined that they do not remember it.",
                },
                daysSinceApplied: {
                  type: ["integer", "null"],
                  description:
                    "Whole days since the applied date, counted in the user's time zone; null without an applied date.",
                },
                followUpDay: {
                  type: ["integer", "null"],
                  enum: [7, 14, 21, null],
                  description:
                    "Latest follow-up point, in days after applying, that a job still at the applied status has reached; null before the first point and for every other status. FoundRole never moves or archives a job by itself.",
                },
              },
              required: ["id"],
            },
            trackedJobs: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  id: {
                    type: "string",
                  },
                  status: {
                    type: "string",
                  },
                  subStatus: {
                    type: ["string", "null"],
                  },
                  stage: {
                    type: "string",
                    enum: [
                      "saved",
                      "applied",
                      "replies",
                      "interviews",
                      "archive",
                    ],
                    description:
                      "Column of the FoundRole tracker this job stands in.",
                  },
                  interviewAt: {
                    type: ["string", "null"],
                    description:
                      "Interview date of a job at the interviewing status, past dates included.",
                  },
                  declinedAt: {
                    type: ["string", "null"],
                    description:
                      "When a job the employer declined was moved to that state.",
                  },
                  closed: {
                    type: "boolean",
                    description:
                      "True when the employer has closed the posting.",
                  },
                  notes: {
                    type: ["string", "null"],
                  },
                  isStarred: {
                    type: "boolean",
                  },
                  deadline: {
                    type: ["string", "null"],
                    description:
                      "Last day to apply: a plain date, or a moment when a time is stored.",
                  },
                  salaryOffered: {
                    type: ["number", "null"],
                  },
                  salaryOfferedType: {
                    type: ["string", "null"],
                  },
                  reminderAt: {
                    type: ["string", "null"],
                  },
                  appliedAt: {
                    type: ["string", "null"],
                  },
                  createdAt: {
                    type: ["string", "null"],
                  },
                  updatedAt: {
                    type: ["string", "null"],
                  },
                  tags: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  contacts: {
                    type: "array",
                    items: {
                      type: "object",
                    },
                  },
                  trackable: {
                    type: ["object", "null"],
                  },
                  appliedDateUnknown: {
                    type: "boolean",
                    description:
                      "True for a job at the applied status with no stored applied date, unless the person said they do not remember it. FoundRole never fills that date in by itself; it comes from the person and tracker_update stores it in applied_at, or records in applied_date_declined that they do not remember it.",
                  },
                  daysSinceApplied: {
                    type: ["integer", "null"],
                    description:
                      "Whole days since the applied date, counted in the user's time zone; null without an applied date.",
                  },
                  followUpDay: {
                    type: ["integer", "null"],
                    enum: [7, 14, 21, null],
                    description:
                      "Latest follow-up point, in days after applying, that a job still at the applied status has reached; null before the first point and for every other status. FoundRole never moves or archives a job by itself.",
                  },
                  needsAction: {
                    type: "boolean",
                    description:
                      "True when the job waits on the person: a saved job that closes within a week, an application with no reply that is due a follow-up, or an interview with no date or a past date. These jobs come first in the list.",
                  },
                  job: {
                    type: ["object", "null"],
                  },
                },
                required: ["id"],
              },
            },
            statusOrder: {
              type: "array",
              items: {
                type: "string",
              },
            },
            subStatusOrder: {
              type: "object",
            },
            totalCount: {
              type: "integer",
            },
            needsActionCount: {
              type: "integer",
            },
            hasMore: {
              type: "boolean",
            },
            trackerWebUrl: {
              type: "string",
            },
            listFilters: {
              type: "object",
              properties: {
                status: {
                  type: "string",
                },
                activeReminders: {
                  type: "boolean",
                },
                limit: {
                  type: "integer",
                },
                offset: {
                  type: "integer",
                },
              },
            },
            figureSources: {
              type: ["object", "null"],
              properties: {
                source: {
                  type: "string",
                  enum: ["FoundRole"],
                },
                methodologyUrl: {
                  type: "string",
                },
                estimatedSalary: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                  },
                },
                ghostScore: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                  },
                },
                visaRecords: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                    falseMeans: {
                      type: "string",
                    },
                  },
                },
              },
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: true,
          idempotentHint: false,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "job_alert_subscribe",
        title: "Create a job alert",
        description:
          'Subscribes the authenticated user to job alerts for a specific saved job search.\n\n**Input:**\n- `job_search_id`: The job search identifier to subscribe to (required). Accepts either the job search UUID or the composite job ID returned by `jobs_search` / `jobs_details` (format: "seo_id--job_search_id").\n- `delivery`: digest, fast (optional). Fast email is not available on every account and needs enough new matches for the exact saved search. Unsupported fast selection returns a validation error and keeps the existing delivery mode.\n- `frequency`: Alert frequency — one of daily, weekly, monthly (optional, defaults to "weekly")\n\n**Output:**\nReturns the created or updated job alert with id, status, and frequency, beside the user\'s current job alerts in the same shape and order as the first page of `job_alert_list`.\nIdempotent: calling this tool for an already-subscribed search updates the existing alert without creating a duplicate. An existing active alert with the same query text, location, company and filters, and at least the same radius, is returned instead of a new one, with the requested frequency applied to it.\nA user keeps one alert per query and place. When they already have an active alert for the same query and place with other filters or a wider radius, this tool changes that alert to the new search instead of adding a second one: the returned `jobAlert.id` is the existing alert, `jobSearchId` is the new search, and `message` says the alert was changed.\n\n**Delivery:**\nDigest alerts arrive together in one email, one section per query and place. Opted-in fast alerts are sent separately while the account has them: matches found overnight arrive in one morning email at the hour the user usually starts the day, and later matches follow at least 3 hours after the previous email, up to 3 emails per local day. A fast email carries only jobs found since the previous one, never a job already sent to the user, a role from the same employer sent in the last 30 days, or a job in the user\'s tracker. When the account no longer has fast alerts they return to the ordinary digest and retain the saved fast preference. Each section applies every filter of its saved search, the same way `jobs_search` does for that account, and lists the jobs by relevance, or by salary or match when the search was saved with that sort. A job appears in the digest once, even when it matches several alerts, and no email is sent when there are no new matches. The digest follows the most frequent alert, and arrives less often when the user has not used FoundRole for a while.\n',
        inputSchema: {
          type: "object",
          properties: {
            job_search_id: {
              type: "string",
              description:
                'Job search UUID or composite job id ("seo_id--job_search_id") from jobs_search results',
            },
            delivery: {
              type: "string",
              description:
                "Delivery mode: digest, fast; fast is not available on every account and needs a qualifying search",
            },
            frequency: {
              type: "string",
              description:
                'Alert frequency: daily, weekly, monthly (defaults to "weekly")',
            },
          },
          required: ["job_search_id"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            jobAlert: {
              type: "object",
              properties: {
                id: {
                  type: "string",
                },
                jobSearchId: {
                  type: "string",
                },
                status: {
                  type: "string",
                },
                frequency: {
                  type: "string",
                },
                delivery: {
                  type: "string",
                },
                fastActive: {
                  type: "boolean",
                },
                subscriptionSource: {
                  type: "string",
                },
              },
              required: ["id"],
            },
            jobAlerts: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  id: {
                    type: "string",
                  },
                  status: {
                    type: "string",
                  },
                  frequency: {
                    type: "string",
                  },
                  delivery: {
                    type: "string",
                  },
                  fastActive: {
                    type: "boolean",
                  },
                  subscriptionSource: {
                    type: "string",
                  },
                  lastSentAt: {
                    type: ["string", "null"],
                  },
                  createdAt: {
                    type: "string",
                  },
                  updatedAt: {
                    type: "string",
                  },
                  jobSearch: {
                    type: ["object", "null"],
                  },
                },
                required: ["id"],
              },
            },
            frequencies: {
              type: "array",
              items: {
                type: "string",
              },
            },
            totalCount: {
              type: "integer",
            },
            hasMore: {
              type: "boolean",
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: true,
          idempotentHint: true,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "job_alert_unsubscribe",
        title: "Unsubscribe from a job alert",
        description:
          "Unsubscribes the authenticated user from one saved search or from all job alerts.\nA bulk unsubscribe covers every subscription source and requires explicit confirmation.\n\n**Input:**\n- `job_search_id`: The job search UUID or composite job ID returned by `jobs_search` or `jobs_details` for one alert.\n- `all`: Selects all alerts when true, paired with `confirm: true`.\n\n**Output:**\nConfirms the alert has been unsubscribed, beside the user's current job alerts in the same shape and order as the first page of `job_alert_list`.\nIdempotent: returns success even when the user was not subscribed or is already unsubscribed.\n",
        inputSchema: {
          type: "object",
          properties: {
            job_search_id: {
              type: "string",
              description:
                'Job search UUID or composite job id ("seo_id--job_search_id") from jobs_search results',
            },
            all: {
              type: "boolean",
              description: "All alerts across every subscription source",
            },
            confirm: {
              type: "boolean",
              description:
                "Explicit confirmation required for a bulk unsubscribe",
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
            },
            message: {
              type: "string",
            },
            jobAlerts: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  id: {
                    type: "string",
                  },
                  status: {
                    type: "string",
                  },
                  frequency: {
                    type: "string",
                  },
                  delivery: {
                    type: "string",
                  },
                  fastActive: {
                    type: "boolean",
                  },
                  subscriptionSource: {
                    type: "string",
                  },
                  lastSentAt: {
                    type: ["string", "null"],
                  },
                  createdAt: {
                    type: "string",
                  },
                  updatedAt: {
                    type: "string",
                  },
                  jobSearch: {
                    type: ["object", "null"],
                  },
                },
                required: ["id"],
              },
            },
            frequencies: {
              type: "array",
              items: {
                type: "string",
              },
            },
            totalCount: {
              type: "integer",
            },
            hasMore: {
              type: "boolean",
            },
          },
          required: ["success"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: true,
          idempotentHint: true,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "job_alert_list",
        title: "List job alerts",
        description:
          "Lists the authenticated user's job alerts across all subscription sources (regular, company page, MCP).\n\n**Input:**\n- `status`: Filter by status — one of pending, active, unsubscribed (optional, default: all statuses)\n- `limit`: Number of results to return (default 20, max 50)\n- `offset`: Number of results to skip (default 0)\n\n**Output:**\nReturns the user's job alerts with pagination info and a summary of the underlying job search\n(query, location, company where available).\n",
        inputSchema: {
          type: "object",
          properties: {
            status: {
              type: "string",
              description: "Filter by status: pending, active, unsubscribed",
            },
            limit: {
              type: "integer",
              description: "Number of results to return (default 20, max 50)",
              minimum: 1,
              maximum: 50,
            },
            offset: {
              type: "integer",
              description: "Number of results to skip (default 0)",
              minimum: 0,
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            jobAlerts: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  id: {
                    type: "string",
                  },
                  status: {
                    type: "string",
                  },
                  frequency: {
                    type: "string",
                  },
                  delivery: {
                    type: "string",
                  },
                  fastActive: {
                    type: "boolean",
                  },
                  subscriptionSource: {
                    type: "string",
                  },
                  lastSentAt: {
                    type: ["string", "null"],
                  },
                  createdAt: {
                    type: "string",
                  },
                  updatedAt: {
                    type: "string",
                  },
                  jobSearch: {
                    type: ["object", "null"],
                  },
                },
                required: ["id"],
              },
            },
            frequencies: {
              type: "array",
              items: {
                type: "string",
              },
            },
            totalCount: {
              type: "integer",
            },
            hasMore: {
              type: "boolean",
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: false,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "jobs_search",
        title: "Search jobs",
        description:
          "Searches current job listings by the user's explicit criteria or by fit to their FoundRole profile.\nFor a search expressed in another language, the English query and the original role or skill words are searched together. The English query faithfully translates the whole phrase, including specialty, skills, seniority and qualifiers such as working student, temporary, helper, part-time, export or the named area. Location and other structured constraints are separate filters.\nResults may be filtered by location, company, and how recently a job was posted.\n\nEach result carries an `id` and `resultItemId`; jobs_details takes them as `job_id` and\n`result_item_id` and returns the job's full description, requirements, and benefits. One call returns one answer: there is no next page, and the\nresponse links to the same search on the FoundRole website for the rest of the list.\n\n`queries` holds up to 4 different roles for one call. Each role is searched on its own with the same place and\nfilters and counts as one search. The jobs of the answer are divided between the roles and come grouped by role, a job found for\ntwo roles is listed once, and `roles` gives each role's count and its link to the same search on the website.\n\nJobs of the employers the user asked not to see (saved with profile_conditions_save) are left out of every\nanswer, except when the call names an employer. The answer lists those employers.\n\nAn omitted query returns the user's personalized feed, subject to the supplied filters: jobs of the profile role\nand related jobs, ordered by closeness to that role, the personal match where one is known and the distance of\nthe place. Roles the user chose come before roles suggested from the resume. A query, including one that names a profile role, searches the general catalog by its own words and\nexplicit criteria. A job carries a personal match only when the FoundRole profile has skills, from a resume or\nsaved in the conversation, and the job states enough skills to compare; other jobs have no match value. A feed that is still being prepared returns a processing status, and an\naccount without a role can receive a role question. With no named location, a personalized feed\ncan cover the whole country when the local supply for the role is limited. The `searchedPlace`\nfield identifies its actual area, and `coverage` reports nearby and country-wide supply.\nThe effective role, when available, appears in savedRole. Its explicitlySaved field identifies\nan account selection. The role can otherwise be inferred from the profile. A search that names\na different role leaves the account's selections unchanged. A search without a location runs in the place saved on the account.\nWhen that place is a city outside the United States, the search also returns remote jobs open across its country; on-site and hybrid jobs elsewhere in the country come with a search that names the country. An account\nwith no saved place searches where the user is now when the client reports it, otherwise the default country. Such a response names the place\nsearched as searchedPlace, with remoteCountry when remote jobs of the country were added. A query represents work the user explicitly names. Search results are available\nalongside an optional `roleSaveOffer` to save the resolved role, pending user confirmation.\nIts careerProfileId is the career_profile_id argument of profile_role_set.\nA response for a request that names no exact role can carry a guide\nquestion the widget shows to the user. Job details include\nFoundRole salary benchmarks, H-1B sponsorship signals, E-Verify status, and job-trust analysis;\nlist-level employer signals follow the user's current entitlements. Pay estimates, real-or-ghost\ngrades and visa records are FoundRole figures, attributed once per response in\n`figureSources`: `source` (FoundRole), `methodologyUrl` (the FoundRole page\nthat explains how they are computed) and, for each kind of figure the listed jobs carry\n(`estimatedSalary`, `ghostScore`, and `visaRecords` for h1bSponsor, eVerify\nand h1bPetitions), its `basis` (what it is computed from) and section link; knowledge_search returns\nthe same explanation. A pay estimate's posting count is that job's estimatedSalary.sampleSize, and\nestimatedSalary.basedOn names the postings it was built from (the same role in the same area, or a\nwider match when that area has too few). A false\nh1bSponsor or eVerify means no record was found in those files, not that the employer does not\nsponsor; a job without them carries no visa claim.\n\nConstraints in the user's request — remote-only work, H1B sponsorship, a minimum salary,\na minimum match grade — are the search parameters remote, h1b_sponsors_only,\nsalary_floor, and min_match. The search enforces only constraints passed as parameters; a constraint left out\nof the call is not applied to the result set.\n\nQuery results are ordered by relevance to the query. The sort parameter (score, posted_at, match, salary)\nsets the order: posted_at with a query keeps the relevance order (the jobs that fit the query first, recent ones preferred among them, not in strict date order) and without a query orders by posting date, salary orders by pay and\nmatch by personal fit, with jobs without a match value last. In the personalized feed, posted_at and salary\nlist the jobs of the profile role before related jobs. posted_days_ago is a posting window;\na search without it covers every open job. When fewer than 4 jobs in the window fit a typed query well,\nwell fitting jobs up to 90 days old stand before the weaker recent ones, and each carries\n`widened` (window).\n\nJob type, work mode, required education, experience level, benefits, bonuses, employers to include or\nexclude, and the search radius are the parameters employment_types, work_modes, education,\nexperience_levels, benefits, bonuses_only, companies, exclude_companies and radius. Remote and hybrid\nare independent work modes. A job that states another value than the filter is left out, and so is a job that does not state the\nfiltered attribute, with one exception: when fewer than 4 jobs fit a typed query well, well fitting jobs up to\n90 days old whose ad does not state the asked job type, experience level, work mode (on_site or hybrid),\neducation or pay stand before the weaker ones. Each carries `widened` and, in `notStated`, the conditions its ad does not state.\nOne brand inside a company is hiring_brand next to company.\n\nA company name that several employers share covers all of them, and the response names each with its\ndomain; an employer's domain in place of a name (company, companies or exclude_companies) means that\nemployer alone.\n\nA typed search leaves out jobs far in meaning from the query. Jobs whose title names the requested work come first; when\nfew of them meet the filters, jobs of neighbouring professions follow, and each job title shows which one it is. An answer with fewer than 4\ncards includes availability in the requested place, its country and for remote work. If removing one filter increases local\navailability, the answer names the filter and gives the resulting count.\n\nFor searches without a typed query, the answer may also be widened when fewer than 4 jobs match.\nEach added job carries `widened` (window). A search limited by posted_days_ago takes\nthe first longer window that holds enough jobs: 7 days, 30 days or any posting date. Jobs that met the request as asked\ncome first, and `widening` states how many there were and what each step added. The place, the radius, the work mode, experience level,\njob type, pay floor, employer, visa sponsorship and every other filter are never widened.\n\nEvery filter (including sort, min_match, h1b_sponsors_only, salary_floor, remote, work_modes, benefits, bonuses_only, companies, exclude_companies) and every sort applies to every search. min_match and\nthe match order need skills on the FoundRole profile.\nAn answer lists the first matching jobs and states how many more match; the same search continues on the FoundRole website.\n",
        inputSchema: {
          type: "object",
          properties: {
            original_query: {
              type: "string",
              description:
                "The user’s original non-English role or skill words, with the original spelling and accents.",
            },
            original_language: {
              type: "string",
              description:
                "ISO 639-1 code of the user’s language, such as fr, es, de or pt. Without original_query it names the language of query.",
            },
            query: {
              type: "string",
              description:
                "English job title or skill phrase. A translation preserves every role qualifier in the original phrase. An omitted query uses the profile.",
            },
            queries: {
              type: "array",
              items: {
                type: "string",
              },
              minItems: 1,
              maxItems: 4,
              description:
                'Up to 4 different roles to search in one call, one English role per item, such as ["registered nurse", "medical assistant"]. Used in place of query. More roles take another call. Other words for the same role are not a different role.',
            },
            original_queries: {
              type: "array",
              items: {
                type: "string",
              },
              minItems: 1,
              maxItems: 4,
              description:
                "The user’s own non-English words for the roles in queries, in the same order, one for each item, up to 4.",
            },
            location: {
              type: "string",
              description: "Geographic location (e.g., 'Boston, MA')",
            },
            company: {
              type: "string",
              description:
                "Official company name, employer domain, or exact lookupValue from company_lookup",
            },
            hiring_brand: {
              type: "string",
              description:
                'Filter: one brand inside the company, for example company "Google" with hiring_brand "YouTube"; used only together with company.',
            },
            posted_days_ago: {
              type: "integer",
              minimum: 1,
              maximum: 365,
              description:
                "Posting window in days (1-365). When fewer than 4 jobs in it fit a typed query well, well fitting jobs up to 90 days old are added, marked with `widened`.",
            },
            remote: {
              type: "boolean",
              description:
                "Filter: only remote-eligible jobs, matched across the whole country of the requested location rather than its radius.",
            },
            h1b_sponsors_only: {
              type: "boolean",
              description: "Filter: only companies known to sponsor H1B visas.",
            },
            salary_floor: {
              type: "integer",
              minimum: 0,
              description:
                "Filter: minimum annualized salary, in the currency of the searched country unless salary_currency names another (USD in a search without a country); a posting qualifies when the lower bound of its pay band reaches the floor. Pay stated in USD is compared at the exchange rate. A job that states a lower pay is dropped, and so is a job that states no pay, except the marked ones that complete a short answer.",
            },
            salary_currency: {
              type: "string",
              pattern: "^[A-Z]{3}$",
              description:
                "ISO 4217 code of the currency of salary_floor, such as INR or EUR; used only together with it.",
            },
            min_match: {
              type: "string",
              enum: ["A", "B", "C", "A-", "B+", "B-", "C+"],
              description:
                "Filter: lowest personal FoundRole match grade to keep, the same letter each job shows in insights.match.grade: A, B, C, from the best down. A keeps only the closest matches; B keeps good and strong matches; C also keeps fair ones. The letters with a sign belong to the former scale and are read as the nearest of these three. Needs skills on the FoundRole profile, from a resume or saved in the conversation.",
            },
            sort: {
              type: "string",
              enum: ["score", "posted_at", "match", "salary"],
              description:
                "Result order (score, posted_at, match, salary): score is relevance to the query, or fit to the profile role without a query, and the order of every request that sets no sort; posted_at with a query keeps the relevance order (the jobs that fit the query first, recent ones preferred among them, not in strict date order) and without a query orders by posting date; salary is highest pay first; match is best personal fit first and needs skills on the FoundRole profile.",
            },
            employment_types: {
              type: "array",
              items: {
                type: "string",
                enum: [
                  "full_time",
                  "part_time",
                  "contractor",
                  "temporary",
                  "intern",
                  "volunteer",
                  "per_diem",
                  "other",
                ],
              },
              description:
                "Filter: jobs offered as any of these employment types (full_time, part_time, contractor, temporary, intern, volunteer, per_diem, other).",
            },
            work_modes: {
              type: "array",
              items: {
                type: "string",
                enum: ["on_site", "remote", "hybrid"],
              },
              description:
                'Filter: jobs in any of these work modes (on_site, remote, hybrid). remote is matched across the whole country of the location, the others within the radius. ["remote"] is the same search as remote: true.',
            },
            education: {
              type: "array",
              items: {
                type: "string",
                enum: [
                  "no_requirements",
                  "high_school",
                  "associate_degree",
                  "bachelor_degree",
                  "professional_certificate",
                  "postgraduate_degree",
                ],
              },
              description:
                "Filter: jobs whose posting requires one of these education levels (no_requirements, high_school, associate_degree, bachelor_degree, professional_certificate, postgraduate_degree); bachelor_degree means the posting asks for a bachelor degree, not that it suits someone holding one.",
            },
            experience_levels: {
              type: "array",
              items: {
                type: "string",
                enum: [
                  "entry_level",
                  "mid_level",
                  "senior_level",
                  "executive",
                  "level_not_stated",
                ],
              },
              description:
                "Filter: jobs at any of these experience levels (entry_level, mid_level, senior_level, executive, level_not_stated). The level comes from the years of experience the posting asks for and the seniority in its title, the higher of the two; entry_level never includes a posting asking for more than two years. level_not_stated selects jobs whose level cannot be derived; it can be selected alone or alongside other levels.",
            },
            benefits: {
              type: "array",
              items: {
                type: "string",
              },
              maxItems: 10,
              description:
                'Filter: up to 10 benefit names such as "health insurance", "401k" or "parental leave"; a job qualifies only when it states every listed benefit. Names that match no known benefit are ignored.',
            },
            bonuses_only: {
              type: "boolean",
              description:
                "Filter: only jobs that state a bonus (sign-on, performance, referral, commission and the like).",
            },
            companies: {
              type: "array",
              items: {
                type: "string",
              },
              maxItems: 20,
              description:
                "Filter: up to 20 official company names or exact lookupValues from company_lookup; a job from any of them qualifies, across every job board each employer posts on. Next to company, a job has to match both; hiring_brand narrows company only.",
            },
            exclude_companies: {
              type: "array",
              items: {
                type: "string",
              },
              maxItems: 20,
              description:
                "Filter: up to 20 official company names or exact lookupValues from company_lookup whose jobs are removed from the results, across every job board each employer posts on. Employers saved with profile_conditions_save are left out without being named here.",
            },
            radius: {
              type: "integer",
              minimum: 5,
              maximum: 100,
              description:
                "Search radius in miles around a city location (default 40); not used for state, country or remote searches.",
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            jobs: {
              type: "array",
              items: {
                type: "object",
                required: ["id"],
                properties: {
                  id: {
                    type: "string",
                  },
                  title: {
                    type: ["string", "null"],
                  },
                  companyName: {
                    type: ["string", "null"],
                  },
                  location: {
                    type: ["string", "null"],
                  },
                  salary: {
                    type: ["string", "null"],
                  },
                  url: {
                    type: ["string", "null"],
                  },
                  logoUrl: {
                    type: ["string", "null"],
                  },
                  link: {
                    type: ["string", "null"],
                  },
                  description: {
                    type: ["string", "null"],
                  },
                  skills: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  benefits: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  bonuses: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  requirements: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  employmentType: {
                    type: ["string", "null"],
                  },
                  workLocationType: {
                    type: ["string", "null"],
                  },
                  estimatedSalary: {
                    type: ["object", "null"],
                    properties: {
                      median: {
                        type: ["number", "null"],
                      },
                      p25: {
                        type: ["number", "null"],
                      },
                      p75: {
                        type: ["number", "null"],
                      },
                      min: {
                        type: ["number", "null"],
                      },
                      max: {
                        type: ["number", "null"],
                      },
                      currency: {
                        type: ["string", "null"],
                      },
                      sampleSize: {
                        type: ["integer", "null"],
                      },
                      basedOn: {
                        type: ["string", "null"],
                      },
                      updatedAt: {
                        type: ["string", "null"],
                      },
                    },
                  },
                  salaryBand: {
                    type: ["object", "null"],
                    properties: {
                      min: {
                        type: "number",
                      },
                      max: {
                        type: "number",
                      },
                    },
                  },
                  companySize: {
                    type: ["string", "null"],
                  },
                  companyWebsite: {
                    type: ["string", "null"],
                  },
                  category: {
                    type: ["string", "null"],
                  },
                  subcategory: {
                    type: ["string", "null"],
                  },
                  postedAt: {
                    type: ["string", "null"],
                  },
                  insights: {
                    type: ["object", "null"],
                    properties: {
                      match: {
                        type: ["object", "null"],
                        properties: {
                          score: {
                            type: ["integer", "null"],
                          },
                          grade: {
                            type: ["string", "null"],
                          },
                          gradeConfidence: {
                            type: ["string", "null"],
                          },
                          gradeReasons: {
                            type: "array",
                            items: {
                              type: "object",
                              properties: {
                                code: {
                                  type: "string",
                                },
                                severity: {
                                  type: "string",
                                },
                                params: {
                                  type: ["object", "null"],
                                },
                                ceilingGrade: {
                                  type: ["string", "null"],
                                },
                              },
                            },
                          },
                          insufficientData: {
                            type: "boolean",
                          },
                          unscoredReason: {
                            type: ["string", "null"],
                            enum: ["THIN_POSTING", "NOT_COMPARED", null],
                          },
                          matchedCount: {
                            type: "integer",
                          },
                          missingRequired: {
                            type: "array",
                            items: {
                              type: "string",
                            },
                          },
                          missingRequiredTotal: {
                            type: "integer",
                          },
                          requiredTotal: {
                            type: "integer",
                          },
                          matchedRequiredCount: {
                            type: "integer",
                          },
                          missingNice: {
                            type: "array",
                            items: {
                              type: "string",
                            },
                          },
                          missingNiceTotal: {
                            type: "integer",
                          },
                          seniorityMatch: {
                            type: ["string", "null"],
                          },
                          breakdown: {
                            type: ["object", "null"],
                            properties: {
                              skillScore: {
                                type: ["number", "null"],
                              },
                              userRank: {
                                type: ["integer", "null"],
                              },
                              jobRank: {
                                type: ["integer", "null"],
                              },
                              userTrack: {
                                type: ["string", "null"],
                              },
                              jobTrack: {
                                type: ["string", "null"],
                              },
                              scoredSkillCount: {
                                type: ["integer", "null"],
                              },
                              alignmentKind: {
                                type: ["string", "null"],
                              },
                              jobCareerProfileId: {
                                type: ["integer", "null"],
                              },
                              jobCareerSpecializationId: {
                                type: ["integer", "null"],
                              },
                            },
                          },
                        },
                      },
                      h1bSponsor: {
                        type: ["boolean", "null"],
                      },
                      employerFilingHistory: {
                        type: ["object", "null"],
                        properties: {
                          id: {
                            type: "string",
                          },
                          subject: {
                            type: ["object", "null"],
                            properties: {
                              id: {
                                type: "string",
                              },
                              domainDictionaryId: {
                                type: "string",
                              },
                              name: {
                                type: "string",
                              },
                              domain: {
                                type: "string",
                              },
                            },
                          },
                          attribution: {
                            type: "string",
                            enum: ["FILED_BY"],
                          },
                          bindingStatus: {
                            type: "string",
                            enum: ["LEGACY_UNREVIEWED", "UNRESOLVED"],
                          },
                          availability: {
                            type: "string",
                            enum: [
                              "AVAILABLE",
                              "NO_FILINGS",
                              "UNRESOLVED_EMPLOYER",
                              "NOT_READY",
                            ],
                          },
                          coverage: {
                            type: "array",
                            items: {
                              type: "object",
                              properties: {
                                id: {
                                  type: "string",
                                },
                                fiscalYear: {
                                  type: "integer",
                                },
                                quarter: {
                                  type: "integer",
                                },
                              },
                            },
                          },
                          currentPeriod: {
                            type: ["object", "null"],
                            properties: {
                              id: {
                                type: "string",
                              },
                              label: {
                                type: "string",
                              },
                              startFiscalYear: {
                                type: "integer",
                              },
                              startQuarter: {
                                type: "integer",
                              },
                              endFiscalYear: {
                                type: "integer",
                              },
                              endQuarter: {
                                type: "integer",
                              },
                              coveredQuarters: {
                                type: "array",
                                items: {
                                  type: "object",
                                  properties: {
                                    id: {
                                      type: "string",
                                    },
                                    fiscalYear: {
                                      type: "integer",
                                    },
                                    quarter: {
                                      type: "integer",
                                    },
                                  },
                                },
                              },
                              complete: {
                                type: "boolean",
                              },
                            },
                          },
                          current: {
                            type: ["object", "null"],
                            properties: {
                              id: {
                                type: "string",
                              },
                              filings: {
                                type: "integer",
                              },
                              workerPositions: {
                                type: "integer",
                              },
                            },
                          },
                          history: {
                            type: "object",
                            properties: {
                              id: {
                                type: "string",
                              },
                              access: {
                                type: "string",
                                enum: [
                                  "AVAILABLE",
                                  "RESTRICTED",
                                  "UNAVAILABLE",
                                ],
                              },
                              points: {
                                type: ["array", "null"],
                                items: {
                                  type: "object",
                                  properties: {
                                    id: {
                                      type: "string",
                                    },
                                    filings: {
                                      type: "integer",
                                    },
                                    workerPositions: {
                                      type: "integer",
                                    },
                                    period: {
                                      type: ["object", "null"],
                                      properties: {
                                        id: {
                                          type: "string",
                                        },
                                        label: {
                                          type: "string",
                                        },
                                        startFiscalYear: {
                                          type: "integer",
                                        },
                                        startQuarter: {
                                          type: "integer",
                                        },
                                        endFiscalYear: {
                                          type: "integer",
                                        },
                                        endQuarter: {
                                          type: "integer",
                                        },
                                        coveredQuarters: {
                                          type: "array",
                                          items: {
                                            type: "object",
                                            properties: {
                                              id: {
                                                type: "string",
                                              },
                                              fiscalYear: {
                                                type: "integer",
                                              },
                                              quarter: {
                                                type: "integer",
                                              },
                                            },
                                          },
                                        },
                                        complete: {
                                          type: "boolean",
                                        },
                                      },
                                    },
                                  },
                                },
                              },
                            },
                          },
                          wageLevel: {
                            type: "object",
                            properties: {
                              id: {
                                type: "string",
                              },
                              period: {
                                type: ["object", "null"],
                                properties: {
                                  id: {
                                    type: "string",
                                  },
                                  label: {
                                    type: "string",
                                  },
                                  startFiscalYear: {
                                    type: "integer",
                                  },
                                  startQuarter: {
                                    type: "integer",
                                  },
                                  endFiscalYear: {
                                    type: "integer",
                                  },
                                  endQuarter: {
                                    type: "integer",
                                  },
                                  coveredQuarters: {
                                    type: "array",
                                    items: {
                                      type: "object",
                                      properties: {
                                        id: {
                                          type: "string",
                                        },
                                        fiscalYear: {
                                          type: "integer",
                                        },
                                        quarter: {
                                          type: "integer",
                                        },
                                      },
                                    },
                                  },
                                  complete: {
                                    type: "boolean",
                                  },
                                },
                              },
                              sampleSize: {
                                type: "integer",
                              },
                              availability: {
                                type: "string",
                                enum: [
                                  "AVAILABLE",
                                  "NO_FILINGS",
                                  "INSUFFICIENT_SAMPLE",
                                  "NOT_STATED",
                                  "NOT_READY",
                                  "UNRESOLVED_EMPLOYER",
                                ],
                              },
                              breakdown: {
                                type: ["object", "null"],
                                properties: {
                                  level1Pct: {
                                    type: ["number", "null"],
                                  },
                                  level2Pct: {
                                    type: ["number", "null"],
                                  },
                                  level3Pct: {
                                    type: ["number", "null"],
                                  },
                                  level4Pct: {
                                    type: ["number", "null"],
                                  },
                                  notStatedPct: {
                                    type: ["number", "null"],
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                      h1bPetitions: {
                        type: ["object", "null"],
                        properties: {
                          count: {
                            type: ["integer", "null"],
                          },
                          workers: {
                            type: ["integer", "null"],
                          },
                          fiscalPeriod: {
                            type: ["string", "null"],
                          },
                        },
                      },
                      eVerify: {
                        type: ["boolean", "null"],
                      },
                      ghostScore: {
                        type: ["object", "null"],
                        properties: {
                          grade: {
                            type: ["string", "null"],
                          },
                          confidence: {
                            type: ["string", "null"],
                          },
                        },
                      },
                      h1bHistory: {
                        type: "array",
                        items: {
                          type: "object",
                          properties: {
                            fiscalPeriod: {
                              type: "string",
                            },
                            petitions: {
                              type: "integer",
                            },
                            workers: {
                              type: "integer",
                            },
                          },
                        },
                      },
                    },
                  },
                  source: {
                    type: "string",
                    enum: ["external", "foundrole"],
                  },
                  lastSeenAt: {
                    type: ["string", "null"],
                  },
                  trackedJob: {
                    type: ["object", "null"],
                  },
                  descriptionSnippet: {
                    type: ["string", "null"],
                  },
                  related: {
                    type: "boolean",
                  },
                  widened: {
                    type: ["string", "null"],
                    enum: ["unstated", "window", null],
                  },
                  looser: {
                    type: "boolean",
                    description:
                      "Listed after the widened jobs: a weaker fit to the query",
                  },
                  notStated: {
                    type: "array",
                    items: {
                      type: "string",
                      enum: [
                        "employment_types",
                        "experience_levels",
                        "work_location_types",
                        "education_requirements",
                        "salary_floor",
                      ],
                    },
                    description:
                      "Asked conditions the ad of this job does not state",
                  },
                  notStatedNote: {
                    type: ["string", "null"],
                    description: "The same conditions in words",
                  },
                  resultItemId: {
                    type: ["string", "null"],
                  },
                  tailoringUrl: {
                    type: ["string", "null"],
                  },
                  coverLetterUrl: {
                    type: ["string", "null"],
                  },
                  tailoringSubject: {
                    type: ["string", "null"],
                  },
                  coverLetterSubject: {
                    type: ["string", "null"],
                  },
                  searchedRole: {
                    type: ["string", "null"],
                  },
                },
              },
            },
            figureSources: {
              type: ["object", "null"],
              properties: {
                source: {
                  type: "string",
                  enum: ["FoundRole"],
                },
                methodologyUrl: {
                  type: "string",
                },
                estimatedSalary: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                  },
                },
                ghostScore: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                  },
                },
                visaRecords: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                    falseMeans: {
                      type: "string",
                    },
                  },
                },
              },
            },
            resultSetId: {
              type: ["string", "null"],
            },
            resultBatchId: {
              type: ["string", "null"],
            },
            jobSearchId: {
              type: ["string", "null"],
            },
            statusOrder: {
              type: "array",
              items: {
                type: "string",
              },
            },
            trackerWebUrl: {
              type: "string",
            },
            profileSetupUrl: {
              type: ["string", "null"],
            },
            profileSetupState: {
              type: ["string", "null"],
            },
            profileSetupMessage: {
              type: ["string", "null"],
            },
            feedKind: {
              type: "string",
            },
            profileSetupQuestion: {
              type: ["string", "null"],
            },
            roleQuestion: {
              type: ["string", "null"],
            },
            totalCount: {
              type: "integer",
            },
            coverage: {
              type: ["object", "null"],
              properties: {
                roleName: {
                  type: ["string", "null"],
                },
                placeName: {
                  type: "string",
                },
                countryName: {
                  type: ["string", "null"],
                },
                exactNearby: {
                  type: "integer",
                },
                exactInCountry: {
                  type: ["integer", "null"],
                },
                remoteOpenToCountry: {
                  type: "integer",
                },
                withoutFilters: {
                  type: ["integer", "null"],
                },
                state: {
                  type: "string",
                  enum: [
                    "enough",
                    "few_nearby",
                    "related_only",
                    "related_off_empty",
                    "none_in_country",
                    "filtered_out",
                  ],
                },
              },
            },
            feedStatus: {
              type: ["string", "null"],
            },
            lowRelevanceNotice: {
              type: ["string", "null"],
            },
            revalidating: {
              type: "boolean",
            },
            continueUrl: {
              type: "string",
            },
            preview: {
              type: ["object", "null"],
              properties: {
                shown: {
                  type: "integer",
                },
                hidden: {
                  type: "integer",
                },
                total: {
                  type: "integer",
                },
                hiddenAtLeast: {
                  type: "boolean",
                },
                continueUrl: {
                  type: ["string", "null"],
                },
              },
            },
            onboardingBanner: {
              type: ["object", "null"],
              properties: {
                title: {
                  type: "string",
                },
                body: {
                  type: "string",
                },
                buttonLabel: {
                  type: "string",
                },
                url: {
                  type: "string",
                },
              },
            },
            savedRole: {
              type: ["object", "null"],
              properties: {
                careerProfileId: {
                  type: "integer",
                },
                name: {
                  type: "string",
                },
                usedForThisSearch: {
                  type: "boolean",
                },
                explicitlySaved: {
                  type: "boolean",
                  description:
                    "Whether the authenticated account explicitly selected this role",
                },
              },
            },
            roleSaveOffer: {
              type: "object",
              required: ["careerProfileId", "name"],
              properties: {
                careerProfileId: {
                  type: "integer",
                },
                name: {
                  type: "string",
                },
              },
            },
            roles: {
              type: "array",
              items: {
                type: "object",
                required: ["query", "shown"],
                properties: {
                  query: {
                    type: "string",
                  },
                  shown: {
                    type: "integer",
                  },
                  total: {
                    type: ["integer", "null"],
                  },
                  totalAtLeast: {
                    type: "boolean",
                  },
                  lowRelevanceNotice: {
                    type: ["string", "null"],
                  },
                  repeatedNotice: {
                    type: ["string", "null"],
                  },
                  continueUrl: {
                    type: ["string", "null"],
                  },
                  widening: {
                    type: ["object", "null"],
                    properties: {
                      askedCount: {
                        type: "integer",
                      },
                      steps: {
                        type: "array",
                        items: {
                          type: "object",
                          properties: {
                            step: {
                              type: "string",
                              enum: ["unstated", "window"],
                            },
                            from: {
                              type: ["integer", "string", "null"],
                            },
                            to: {
                              type: ["integer", "string", "null"],
                            },
                            added: {
                              type: "integer",
                            },
                          },
                        },
                      },
                      shown: {
                        type: "integer",
                      },
                      hiddenCount: {
                        type: "integer",
                      },
                      leftOut: {
                        type: "integer",
                      },
                      reason: {
                        type: "string",
                        enum: ["empty", "short"],
                      },
                      conditions: {
                        type: "array",
                        items: {
                          type: "object",
                          properties: {
                            condition: {
                              type: "string",
                              enum: ["posted_days_ago"],
                            },
                            asked: {
                              type: ["string", "null"],
                            },
                            used: {
                              type: ["string", "null"],
                            },
                            added: {
                              type: "integer",
                            },
                            reason: {
                              type: "string",
                              enum: ["empty", "short"],
                            },
                          },
                        },
                      },
                    },
                  },
                  jobSearchId: {
                    type: ["string", "null"],
                  },
                  resultBatchId: {
                    type: ["string", "null"],
                  },
                  newSince: {
                    type: "string",
                  },
                },
              },
            },
            searchedPlace: {
              type: ["object", "null"],
              properties: {
                name: {
                  type: "string",
                },
                source: {
                  type: "string",
                  enum: ["account", "current", "default"],
                },
                remoteCountry: {
                  type: "string",
                },
              },
            },
            locationRecovery: {
              type: "object",
              required: ["reason", "requested", "options"],
              properties: {
                reason: {
                  type: "string",
                  enum: ["ambiguous", "unknown", "unsupported"],
                },
                requested: {
                  type: "string",
                },
                options: {
                  type: "array",
                  items: {
                    type: "object",
                    required: ["label", "location"],
                    properties: {
                      label: {
                        type: "string",
                      },
                      location: {
                        type: "string",
                      },
                    },
                  },
                },
              },
            },
            placeAlternative: {
              type: "object",
              required: ["label", "location"],
              properties: {
                label: {
                  type: "string",
                },
                location: {
                  type: "string",
                },
              },
            },
            widening: {
              type: ["object", "null"],
              properties: {
                askedCount: {
                  type: "integer",
                },
                steps: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      step: {
                        type: "string",
                        enum: ["unstated", "window"],
                      },
                      from: {
                        type: ["integer", "string", "null"],
                      },
                      to: {
                        type: ["integer", "string", "null"],
                      },
                      added: {
                        type: "integer",
                      },
                    },
                  },
                },
                shown: {
                  type: "integer",
                },
                hiddenCount: {
                  type: "integer",
                },
                leftOut: {
                  type: "integer",
                },
                reason: {
                  type: "string",
                  enum: ["empty", "short"],
                },
                conditions: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      condition: {
                        type: "string",
                        enum: ["posted_days_ago"],
                      },
                      asked: {
                        type: ["string", "null"],
                      },
                      used: {
                        type: ["string", "null"],
                      },
                      added: {
                        type: "integer",
                      },
                      reason: {
                        type: "string",
                        enum: ["empty", "short"],
                      },
                    },
                  },
                },
              },
            },
            appliedConditions: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  condition: {
                    type: "string",
                    enum: [
                      "query",
                      "location",
                      "company",
                      "career_area",
                      "specialty",
                      "radius",
                      "sort",
                      "posted_days_ago",
                      "career_profile",
                      "career_specialization",
                      "min_match",
                      "sponsors_only",
                      "hide_ghost_risk",
                      "salary_floor",
                      "remote_only",
                      "strict_remote_only",
                      "confirmed_work_from_only",
                      "hiring_brand",
                      "facets",
                      "employment_types",
                      "work_location_types",
                      "education_requirements",
                      "experience_levels",
                      "benefits",
                      "bonuses_only",
                      "companies",
                      "exclude_companies",
                    ],
                  },
                  value: {
                    type: "string",
                  },
                },
              },
            },
            guide: {
              type: ["object", "null"],
              properties: {
                steps: {
                  type: "array",
                  items: {
                    type: "object",
                  },
                },
                otherLabel: {
                  type: "string",
                },
                otherPrompt: {
                  type: "string",
                },
              },
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: false,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "jobs_new",
        title: "New jobs since your last check",
        description:
          'Lists the jobs that are new since the user\'s last check, over all the job searches the user ran in this app before.\nIt answers a request for new or fresh jobs that names no role, such as "anything new for me today?", in one call.\n\nFoundRole remembers the searches run with jobs_search or checked here in the last 30 days. The same words,\nplace and employers are one search, checked with its latest filters. The searches of the latest day come first, and one answer\nchecks up to 10 of them. `searchesNotChecked` counts the rest.\nA search that names its role, place or filters is jobs_search.\n\nA job is new when FoundRole received it after the last check of that search. Checks less than 12 hours old belong to\nthe current visit, so a second question on the same day still compares with the visit before.\n\nThe jobs come grouped by search. `roles` gives for each search its name (words, place, employers), how many jobs are new,\nthe time of the last check (`newSince`) and a link that opens the whole search, new and older jobs, on the FoundRole website.\nA search can have new jobs that this answer only counts. `searchesWithNothingNew` names the searches without new jobs. A job found by two searches is listed once.\nJobs of the employers the user asked not to see are left out.\n',
        inputSchema: {
          type: "object",
          properties: {},
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            jobs: {
              type: "array",
              items: {
                type: "object",
                required: ["id"],
                properties: {
                  id: {
                    type: "string",
                  },
                  title: {
                    type: ["string", "null"],
                  },
                  companyName: {
                    type: ["string", "null"],
                  },
                  location: {
                    type: ["string", "null"],
                  },
                  salary: {
                    type: ["string", "null"],
                  },
                  url: {
                    type: ["string", "null"],
                  },
                  logoUrl: {
                    type: ["string", "null"],
                  },
                  link: {
                    type: ["string", "null"],
                  },
                  description: {
                    type: ["string", "null"],
                  },
                  skills: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  benefits: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  bonuses: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  requirements: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  employmentType: {
                    type: ["string", "null"],
                  },
                  workLocationType: {
                    type: ["string", "null"],
                  },
                  estimatedSalary: {
                    type: ["object", "null"],
                    properties: {
                      median: {
                        type: ["number", "null"],
                      },
                      p25: {
                        type: ["number", "null"],
                      },
                      p75: {
                        type: ["number", "null"],
                      },
                      min: {
                        type: ["number", "null"],
                      },
                      max: {
                        type: ["number", "null"],
                      },
                      currency: {
                        type: ["string", "null"],
                      },
                      sampleSize: {
                        type: ["integer", "null"],
                      },
                      basedOn: {
                        type: ["string", "null"],
                      },
                      updatedAt: {
                        type: ["string", "null"],
                      },
                    },
                  },
                  salaryBand: {
                    type: ["object", "null"],
                    properties: {
                      min: {
                        type: "number",
                      },
                      max: {
                        type: "number",
                      },
                    },
                  },
                  companySize: {
                    type: ["string", "null"],
                  },
                  companyWebsite: {
                    type: ["string", "null"],
                  },
                  category: {
                    type: ["string", "null"],
                  },
                  subcategory: {
                    type: ["string", "null"],
                  },
                  postedAt: {
                    type: ["string", "null"],
                  },
                  insights: {
                    type: ["object", "null"],
                    properties: {
                      match: {
                        type: ["object", "null"],
                        properties: {
                          score: {
                            type: ["integer", "null"],
                          },
                          grade: {
                            type: ["string", "null"],
                          },
                          gradeConfidence: {
                            type: ["string", "null"],
                          },
                          gradeReasons: {
                            type: "array",
                            items: {
                              type: "object",
                              properties: {
                                code: {
                                  type: "string",
                                },
                                severity: {
                                  type: "string",
                                },
                                params: {
                                  type: ["object", "null"],
                                },
                                ceilingGrade: {
                                  type: ["string", "null"],
                                },
                              },
                            },
                          },
                          insufficientData: {
                            type: "boolean",
                          },
                          unscoredReason: {
                            type: ["string", "null"],
                            enum: ["THIN_POSTING", "NOT_COMPARED", null],
                          },
                          matchedCount: {
                            type: "integer",
                          },
                          missingRequired: {
                            type: "array",
                            items: {
                              type: "string",
                            },
                          },
                          missingRequiredTotal: {
                            type: "integer",
                          },
                          requiredTotal: {
                            type: "integer",
                          },
                          matchedRequiredCount: {
                            type: "integer",
                          },
                          missingNice: {
                            type: "array",
                            items: {
                              type: "string",
                            },
                          },
                          missingNiceTotal: {
                            type: "integer",
                          },
                          seniorityMatch: {
                            type: ["string", "null"],
                          },
                          breakdown: {
                            type: ["object", "null"],
                            properties: {
                              skillScore: {
                                type: ["number", "null"],
                              },
                              userRank: {
                                type: ["integer", "null"],
                              },
                              jobRank: {
                                type: ["integer", "null"],
                              },
                              userTrack: {
                                type: ["string", "null"],
                              },
                              jobTrack: {
                                type: ["string", "null"],
                              },
                              scoredSkillCount: {
                                type: ["integer", "null"],
                              },
                              alignmentKind: {
                                type: ["string", "null"],
                              },
                              jobCareerProfileId: {
                                type: ["integer", "null"],
                              },
                              jobCareerSpecializationId: {
                                type: ["integer", "null"],
                              },
                            },
                          },
                        },
                      },
                      h1bSponsor: {
                        type: ["boolean", "null"],
                      },
                      employerFilingHistory: {
                        type: ["object", "null"],
                        properties: {
                          id: {
                            type: "string",
                          },
                          subject: {
                            type: ["object", "null"],
                            properties: {
                              id: {
                                type: "string",
                              },
                              domainDictionaryId: {
                                type: "string",
                              },
                              name: {
                                type: "string",
                              },
                              domain: {
                                type: "string",
                              },
                            },
                          },
                          attribution: {
                            type: "string",
                            enum: ["FILED_BY"],
                          },
                          bindingStatus: {
                            type: "string",
                            enum: ["LEGACY_UNREVIEWED", "UNRESOLVED"],
                          },
                          availability: {
                            type: "string",
                            enum: [
                              "AVAILABLE",
                              "NO_FILINGS",
                              "UNRESOLVED_EMPLOYER",
                              "NOT_READY",
                            ],
                          },
                          coverage: {
                            type: "array",
                            items: {
                              type: "object",
                              properties: {
                                id: {
                                  type: "string",
                                },
                                fiscalYear: {
                                  type: "integer",
                                },
                                quarter: {
                                  type: "integer",
                                },
                              },
                            },
                          },
                          currentPeriod: {
                            type: ["object", "null"],
                            properties: {
                              id: {
                                type: "string",
                              },
                              label: {
                                type: "string",
                              },
                              startFiscalYear: {
                                type: "integer",
                              },
                              startQuarter: {
                                type: "integer",
                              },
                              endFiscalYear: {
                                type: "integer",
                              },
                              endQuarter: {
                                type: "integer",
                              },
                              coveredQuarters: {
                                type: "array",
                                items: {
                                  type: "object",
                                  properties: {
                                    id: {
                                      type: "string",
                                    },
                                    fiscalYear: {
                                      type: "integer",
                                    },
                                    quarter: {
                                      type: "integer",
                                    },
                                  },
                                },
                              },
                              complete: {
                                type: "boolean",
                              },
                            },
                          },
                          current: {
                            type: ["object", "null"],
                            properties: {
                              id: {
                                type: "string",
                              },
                              filings: {
                                type: "integer",
                              },
                              workerPositions: {
                                type: "integer",
                              },
                            },
                          },
                          history: {
                            type: "object",
                            properties: {
                              id: {
                                type: "string",
                              },
                              access: {
                                type: "string",
                                enum: [
                                  "AVAILABLE",
                                  "RESTRICTED",
                                  "UNAVAILABLE",
                                ],
                              },
                              points: {
                                type: ["array", "null"],
                                items: {
                                  type: "object",
                                  properties: {
                                    id: {
                                      type: "string",
                                    },
                                    filings: {
                                      type: "integer",
                                    },
                                    workerPositions: {
                                      type: "integer",
                                    },
                                    period: {
                                      type: ["object", "null"],
                                      properties: {
                                        id: {
                                          type: "string",
                                        },
                                        label: {
                                          type: "string",
                                        },
                                        startFiscalYear: {
                                          type: "integer",
                                        },
                                        startQuarter: {
                                          type: "integer",
                                        },
                                        endFiscalYear: {
                                          type: "integer",
                                        },
                                        endQuarter: {
                                          type: "integer",
                                        },
                                        coveredQuarters: {
                                          type: "array",
                                          items: {
                                            type: "object",
                                            properties: {
                                              id: {
                                                type: "string",
                                              },
                                              fiscalYear: {
                                                type: "integer",
                                              },
                                              quarter: {
                                                type: "integer",
                                              },
                                            },
                                          },
                                        },
                                        complete: {
                                          type: "boolean",
                                        },
                                      },
                                    },
                                  },
                                },
                              },
                            },
                          },
                          wageLevel: {
                            type: "object",
                            properties: {
                              id: {
                                type: "string",
                              },
                              period: {
                                type: ["object", "null"],
                                properties: {
                                  id: {
                                    type: "string",
                                  },
                                  label: {
                                    type: "string",
                                  },
                                  startFiscalYear: {
                                    type: "integer",
                                  },
                                  startQuarter: {
                                    type: "integer",
                                  },
                                  endFiscalYear: {
                                    type: "integer",
                                  },
                                  endQuarter: {
                                    type: "integer",
                                  },
                                  coveredQuarters: {
                                    type: "array",
                                    items: {
                                      type: "object",
                                      properties: {
                                        id: {
                                          type: "string",
                                        },
                                        fiscalYear: {
                                          type: "integer",
                                        },
                                        quarter: {
                                          type: "integer",
                                        },
                                      },
                                    },
                                  },
                                  complete: {
                                    type: "boolean",
                                  },
                                },
                              },
                              sampleSize: {
                                type: "integer",
                              },
                              availability: {
                                type: "string",
                                enum: [
                                  "AVAILABLE",
                                  "NO_FILINGS",
                                  "INSUFFICIENT_SAMPLE",
                                  "NOT_STATED",
                                  "NOT_READY",
                                  "UNRESOLVED_EMPLOYER",
                                ],
                              },
                              breakdown: {
                                type: ["object", "null"],
                                properties: {
                                  level1Pct: {
                                    type: ["number", "null"],
                                  },
                                  level2Pct: {
                                    type: ["number", "null"],
                                  },
                                  level3Pct: {
                                    type: ["number", "null"],
                                  },
                                  level4Pct: {
                                    type: ["number", "null"],
                                  },
                                  notStatedPct: {
                                    type: ["number", "null"],
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                      h1bPetitions: {
                        type: ["object", "null"],
                        properties: {
                          count: {
                            type: ["integer", "null"],
                          },
                          workers: {
                            type: ["integer", "null"],
                          },
                          fiscalPeriod: {
                            type: ["string", "null"],
                          },
                        },
                      },
                      eVerify: {
                        type: ["boolean", "null"],
                      },
                      ghostScore: {
                        type: ["object", "null"],
                        properties: {
                          grade: {
                            type: ["string", "null"],
                          },
                          confidence: {
                            type: ["string", "null"],
                          },
                        },
                      },
                      h1bHistory: {
                        type: "array",
                        items: {
                          type: "object",
                          properties: {
                            fiscalPeriod: {
                              type: "string",
                            },
                            petitions: {
                              type: "integer",
                            },
                            workers: {
                              type: "integer",
                            },
                          },
                        },
                      },
                    },
                  },
                  source: {
                    type: "string",
                    enum: ["external", "foundrole"],
                  },
                  lastSeenAt: {
                    type: ["string", "null"],
                  },
                  trackedJob: {
                    type: ["object", "null"],
                  },
                  descriptionSnippet: {
                    type: ["string", "null"],
                  },
                  related: {
                    type: "boolean",
                  },
                  widened: {
                    type: ["string", "null"],
                    enum: ["unstated", "window", null],
                  },
                  looser: {
                    type: "boolean",
                    description:
                      "Listed after the widened jobs: a weaker fit to the query",
                  },
                  notStated: {
                    type: "array",
                    items: {
                      type: "string",
                      enum: [
                        "employment_types",
                        "experience_levels",
                        "work_location_types",
                        "education_requirements",
                        "salary_floor",
                      ],
                    },
                    description:
                      "Asked conditions the ad of this job does not state",
                  },
                  notStatedNote: {
                    type: ["string", "null"],
                    description: "The same conditions in words",
                  },
                  resultItemId: {
                    type: ["string", "null"],
                  },
                  tailoringUrl: {
                    type: ["string", "null"],
                  },
                  coverLetterUrl: {
                    type: ["string", "null"],
                  },
                  tailoringSubject: {
                    type: ["string", "null"],
                  },
                  coverLetterSubject: {
                    type: ["string", "null"],
                  },
                  searchedRole: {
                    type: ["string", "null"],
                  },
                },
              },
            },
            figureSources: {
              type: ["object", "null"],
              properties: {
                source: {
                  type: "string",
                  enum: ["FoundRole"],
                },
                methodologyUrl: {
                  type: "string",
                },
                estimatedSalary: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                  },
                },
                ghostScore: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                  },
                },
                visaRecords: {
                  type: "object",
                  properties: {
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                    falseMeans: {
                      type: "string",
                    },
                  },
                },
              },
            },
            resultSetId: {
              type: ["string", "null"],
            },
            resultBatchId: {
              type: ["string", "null"],
            },
            jobSearchId: {
              type: ["string", "null"],
            },
            statusOrder: {
              type: "array",
              items: {
                type: "string",
              },
            },
            trackerWebUrl: {
              type: "string",
            },
            profileSetupUrl: {
              type: ["string", "null"],
            },
            profileSetupState: {
              type: ["string", "null"],
            },
            profileSetupMessage: {
              type: ["string", "null"],
            },
            feedKind: {
              type: "string",
            },
            profileSetupQuestion: {
              type: ["string", "null"],
            },
            roleQuestion: {
              type: ["string", "null"],
            },
            totalCount: {
              type: "integer",
            },
            coverage: {
              type: ["object", "null"],
              properties: {
                roleName: {
                  type: ["string", "null"],
                },
                placeName: {
                  type: "string",
                },
                countryName: {
                  type: ["string", "null"],
                },
                exactNearby: {
                  type: "integer",
                },
                exactInCountry: {
                  type: ["integer", "null"],
                },
                remoteOpenToCountry: {
                  type: "integer",
                },
                withoutFilters: {
                  type: ["integer", "null"],
                },
                state: {
                  type: "string",
                  enum: [
                    "enough",
                    "few_nearby",
                    "related_only",
                    "related_off_empty",
                    "none_in_country",
                    "filtered_out",
                  ],
                },
              },
            },
            feedStatus: {
              type: ["string", "null"],
            },
            lowRelevanceNotice: {
              type: ["string", "null"],
            },
            revalidating: {
              type: "boolean",
            },
            continueUrl: {
              type: "string",
            },
            preview: {
              type: ["object", "null"],
              properties: {
                shown: {
                  type: "integer",
                },
                hidden: {
                  type: "integer",
                },
                total: {
                  type: "integer",
                },
                hiddenAtLeast: {
                  type: "boolean",
                },
                continueUrl: {
                  type: ["string", "null"],
                },
              },
            },
            onboardingBanner: {
              type: ["object", "null"],
              properties: {
                title: {
                  type: "string",
                },
                body: {
                  type: "string",
                },
                buttonLabel: {
                  type: "string",
                },
                url: {
                  type: "string",
                },
              },
            },
            savedRole: {
              type: ["object", "null"],
              properties: {
                careerProfileId: {
                  type: "integer",
                },
                name: {
                  type: "string",
                },
                usedForThisSearch: {
                  type: "boolean",
                },
                explicitlySaved: {
                  type: "boolean",
                  description:
                    "Whether the authenticated account explicitly selected this role",
                },
              },
            },
            roleSaveOffer: {
              type: "object",
              required: ["careerProfileId", "name"],
              properties: {
                careerProfileId: {
                  type: "integer",
                },
                name: {
                  type: "string",
                },
              },
            },
            roles: {
              type: "array",
              items: {
                type: "object",
                required: ["query", "shown"],
                properties: {
                  query: {
                    type: "string",
                  },
                  shown: {
                    type: "integer",
                  },
                  total: {
                    type: ["integer", "null"],
                  },
                  totalAtLeast: {
                    type: "boolean",
                  },
                  lowRelevanceNotice: {
                    type: ["string", "null"],
                  },
                  repeatedNotice: {
                    type: ["string", "null"],
                  },
                  continueUrl: {
                    type: ["string", "null"],
                  },
                  widening: {
                    type: ["object", "null"],
                    properties: {
                      askedCount: {
                        type: "integer",
                      },
                      steps: {
                        type: "array",
                        items: {
                          type: "object",
                          properties: {
                            step: {
                              type: "string",
                              enum: ["unstated", "window"],
                            },
                            from: {
                              type: ["integer", "string", "null"],
                            },
                            to: {
                              type: ["integer", "string", "null"],
                            },
                            added: {
                              type: "integer",
                            },
                          },
                        },
                      },
                      shown: {
                        type: "integer",
                      },
                      hiddenCount: {
                        type: "integer",
                      },
                      leftOut: {
                        type: "integer",
                      },
                      reason: {
                        type: "string",
                        enum: ["empty", "short"],
                      },
                      conditions: {
                        type: "array",
                        items: {
                          type: "object",
                          properties: {
                            condition: {
                              type: "string",
                              enum: ["posted_days_ago"],
                            },
                            asked: {
                              type: ["string", "null"],
                            },
                            used: {
                              type: ["string", "null"],
                            },
                            added: {
                              type: "integer",
                            },
                            reason: {
                              type: "string",
                              enum: ["empty", "short"],
                            },
                          },
                        },
                      },
                    },
                  },
                  jobSearchId: {
                    type: ["string", "null"],
                  },
                  resultBatchId: {
                    type: ["string", "null"],
                  },
                  newSince: {
                    type: "string",
                  },
                },
              },
            },
            searchedPlace: {
              type: ["object", "null"],
              properties: {
                name: {
                  type: "string",
                },
                source: {
                  type: "string",
                  enum: ["account", "current", "default"],
                },
                remoteCountry: {
                  type: "string",
                },
              },
            },
            locationRecovery: {
              type: "object",
              required: ["reason", "requested", "options"],
              properties: {
                reason: {
                  type: "string",
                  enum: ["ambiguous", "unknown", "unsupported"],
                },
                requested: {
                  type: "string",
                },
                options: {
                  type: "array",
                  items: {
                    type: "object",
                    required: ["label", "location"],
                    properties: {
                      label: {
                        type: "string",
                      },
                      location: {
                        type: "string",
                      },
                    },
                  },
                },
              },
            },
            placeAlternative: {
              type: "object",
              required: ["label", "location"],
              properties: {
                label: {
                  type: "string",
                },
                location: {
                  type: "string",
                },
              },
            },
            widening: {
              type: ["object", "null"],
              properties: {
                askedCount: {
                  type: "integer",
                },
                steps: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      step: {
                        type: "string",
                        enum: ["unstated", "window"],
                      },
                      from: {
                        type: ["integer", "string", "null"],
                      },
                      to: {
                        type: ["integer", "string", "null"],
                      },
                      added: {
                        type: "integer",
                      },
                    },
                  },
                },
                shown: {
                  type: "integer",
                },
                hiddenCount: {
                  type: "integer",
                },
                leftOut: {
                  type: "integer",
                },
                reason: {
                  type: "string",
                  enum: ["empty", "short"],
                },
                conditions: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      condition: {
                        type: "string",
                        enum: ["posted_days_ago"],
                      },
                      asked: {
                        type: ["string", "null"],
                      },
                      used: {
                        type: ["string", "null"],
                      },
                      added: {
                        type: "integer",
                      },
                      reason: {
                        type: "string",
                        enum: ["empty", "short"],
                      },
                    },
                  },
                },
              },
            },
            appliedConditions: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  condition: {
                    type: "string",
                    enum: [
                      "query",
                      "location",
                      "company",
                      "career_area",
                      "specialty",
                      "radius",
                      "sort",
                      "posted_days_ago",
                      "career_profile",
                      "career_specialization",
                      "min_match",
                      "sponsors_only",
                      "hide_ghost_risk",
                      "salary_floor",
                      "remote_only",
                      "strict_remote_only",
                      "confirmed_work_from_only",
                      "hiring_brand",
                      "facets",
                      "employment_types",
                      "work_location_types",
                      "education_requirements",
                      "experience_levels",
                      "benefits",
                      "bonuses_only",
                      "companies",
                      "exclude_companies",
                    ],
                  },
                  value: {
                    type: "string",
                  },
                },
              },
            },
            guide: {
              type: ["object", "null"],
              properties: {
                steps: {
                  type: "array",
                  items: {
                    type: "object",
                  },
                },
                otherLabel: {
                  type: "string",
                },
                otherPrompt: {
                  type: "string",
                },
              },
            },
            searchesWithNothingNew: {
              type: "array",
              items: {
                type: "string",
              },
            },
            searchesNotChecked: {
              type: "integer",
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: false,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "roles_lookup",
        title: "Look up roles",
        description:
          "Matches the user's own words for the work they want against FoundRole's role list and returns up to\n5 roles with open jobs, each with its number of open jobs in the place's state or\ncountry, most jobs first, plus the role already saved on the account. It runs no job search and changes\nnothing on the account. jobs_search returns the jobs for a role.\n",
        inputSchema: {
          type: "object",
          properties: {
            words: {
              type: "string",
              minLength: 1,
              maxLength: 120,
              description:
                'The user\'s own words for the work they want, such as "analyst" or "nurse in a clinic"',
            },
            location: {
              type: "string",
              description:
                "Place to count open jobs in (e.g., 'Austin, TX'); the account's place when omitted",
            },
          },
          required: ["words"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            roles: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  careerProfileId: {
                    type: "integer",
                  },
                  name: {
                    type: "string",
                  },
                  jobCount: {
                    type: "integer",
                  },
                },
              },
            },
            region: {
              type: ["string", "null"],
            },
            savedRole: {
              type: ["string", "null"],
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "profile_role_set",
        title: "Save the role I am looking for",
        description:
          "Saves the one role the user said they are looking for on an account that has no role yet, creating its\nprofile when it has none. Recommendations then show jobs of that role in the account's place, and\nlater searches without a query start from that role. The FoundRole search panel calls it when the user\npicks a role there. In chat, an explicit request to save a role, a choice from a save offer, or confirmation of the\nroleSaveOffer from a search response expresses the user's consent to save. A role named for a search is a search criterion.\nOn an account with another role, the response names the saved role. With replace_existing set,\nthe selected role replaces all earlier roles, including any role derived from the resume.\n",
        inputSchema: {
          type: "object",
          properties: {
            career_profile_id: {
              type: "integer",
              minimum: 1,
              description:
                "The FoundRole role the user chose, as careerProfileId from roles_lookup or a search question",
            },
            replace_existing: {
              type: "boolean",
              description:
                "Replaces previously saved roles, including a resume-derived role, when true",
            },
          },
          required: ["career_profile_id"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
            },
            message: {
              type: "string",
            },
          },
          required: ["success"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: true,
          idempotentHint: true,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "profile_roles_list",
        title: "Read my saved search roles",
        description:
          "Returns the search roles explicitly saved by the authenticated account. Each role has a kind, ID and display name.\nThe list identifies saved roles for name-only removal requests. A removal with a known kind and ID needs no preliminary list.\nRoles inferred from a profile are outside the list and cannot be removed through saved-role tools.\n",
        inputSchema: {
          type: "object",
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
            },
            roles: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: false,
                required: ["kind", "id", "name"],
                properties: {
                  kind: {
                    type: "string",
                    enum: ["career_profile", "career_specialization"],
                  },
                  id: {
                    type: "string",
                    minLength: 1,
                    maxLength: 19,
                  },
                  name: {
                    type: ["string", "null"],
                  },
                },
              },
            },
          },
          required: ["success", "roles"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "profile_role_remove",
        title: "Remove one of my saved search roles",
        description:
          "Removes one explicitly saved search role from the authenticated account. Its known kind and ID\nare sufficient for direct removal in one call. For a name-only request, profile_roles_list\nsupplies the kind and ID of matching saved roles. Inferred roles cannot be removed with this tool.\nReturns whether it was removed and the remaining saved roles. A role already absent leaves the selection as it is.\n",
        inputSchema: {
          type: "object",
          properties: {
            kind: {
              type: "string",
              enum: ["career_profile", "career_specialization"],
              description:
                "Kind of the saved role, as profile_roles_list returns it",
            },
            id: {
              type: "string",
              minLength: 1,
              maxLength: 19,
              description:
                "ID of the saved role, as profile_roles_list returns it",
            },
          },
          required: ["kind", "id"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
            },
            removed: {
              type: "boolean",
            },
            roles: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: false,
                required: ["kind", "id", "name"],
                properties: {
                  kind: {
                    type: "string",
                    enum: ["career_profile", "career_specialization"],
                  },
                  id: {
                    type: "string",
                    minLength: 1,
                    maxLength: 19,
                  },
                  name: {
                    type: ["string", "null"],
                  },
                },
              },
            },
          },
          required: ["success", "removed", "roles"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: true,
          idempotentHint: true,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "company_lookup",
        title: "Look up an employer",
        description:
          "Looks up public employer identities by name or website domain, including employers without current vacancies.\nReturns the canonical company name, any known domain and website, and a lookupValue for employer-filtered job search.\nSeveral matches are candidates for clarification. This lookup does not search jobs.\n",
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              minLength: 1,
              maxLength: 200,
              description: "Employer name or website domain",
            },
          },
          required: ["query"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            status: {
              type: "string",
              enum: ["found", "ambiguous", "missing"],
            },
            candidates: {
              type: "array",
              items: {
                type: "object",
                required: ["name", "lookupValue"],
                properties: {
                  name: {
                    type: "string",
                  },
                  lookupValue: {
                    type: "string",
                  },
                  domain: {
                    type: ["string", "null"],
                  },
                  website: {
                    type: ["string", "null"],
                  },
                  headquarters: {
                    type: ["string", "null"],
                  },
                  contextUrl: {
                    type: ["string", "null"],
                  },
                },
              },
            },
            moreCandidates: {
              type: "boolean",
            },
          },
          required: ["status", "candidates", "moreCandidates"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        },
      },
      {
        name: "profile_get",
        title: "Read my saved career profile",
        description:
          "Returns the authenticated account's saved career profile for a request to read or inspect it.\nIncludes the saved career history, summary, skills, education, projects, qualifications, role provenance and the employers\nthe user does not want to see in searches.\nSaved resume documents are available separately through resume_get.\nThis tool reads the saved profile and resume after the user has allowed this app to do so. Without that permission the answer carries a link to a FoundRole page where the user allows it with one press; the app stays connected and needs no new sign-in.\n",
        inputSchema: {
          type: "object",
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            status: {
              type: "string",
              enum: ["ready", "missing"],
            },
            profile: {
              type: ["object", "null"],
            },
            excludedEmployers: {
              type: "array",
              items: {
                type: "string",
              },
            },
            contextUrl: {
              type: "string",
            },
          },
          required: ["status", "profile", "contextUrl"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        },
      },
      {
        name: "resume_get",
        title: "Read my saved resume",
        description:
          "Returns the actual text of the authenticated person's saved resume: the extracted text of an upload\nor the text of an existing saved version. Without an ID it reads the primary or only resume, or\nidentifies versions to choose from. A continued read uses the returned resume.id, revision, and nextOffset\nas resume_id, revision and offset.\nThis tool reads content; resume_check explains how hiring software parsed a resume.\nThis tool reads the saved profile and resume after the user has allowed this app to do so. Without that permission the answer carries a link to a FoundRole page where the user allows it with one press; the app stays connected and needs no new sign-in.\n",
        inputSchema: {
          type: "object",
          properties: {
            resume_id: {
              type: "string",
              format: "uuid",
              description:
                "FoundRole ID of one saved resume or resume version; the primary or only resume when omitted",
            },
            offset: {
              type: "integer",
              minimum: 0,
              description:
                "Where a continued read starts: nextOffset of the previous answer",
            },
            revision: {
              type: "string",
              minLength: 64,
              maxLength: 64,
              description:
                "revision of the previous answer, for a continued read of the same text",
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            status: {
              type: "string",
              enum: [
                "ready",
                "missing",
                "processing",
                "unavailable",
                "choose_version",
                "restart",
              ],
            },
            contextUrl: {
              type: "string",
            },
            resume: {
              type: "object",
            },
            versions: {
              type: "array",
              items: {
                type: "object",
              },
            },
            moreVersions: {
              type: "boolean",
            },
            text: {
              type: "string",
            },
            revision: {
              type: "string",
            },
            offset: {
              type: "integer",
            },
            nextOffset: {
              type: ["integer", "null"],
            },
            totalCharacters: {
              type: "integer",
            },
          },
          required: ["status", "contextUrl"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        },
      },
      {
        name: "jobs_details",
        title: "Get job details",
        description:
          "Fetches full details for one job by the `id` returned from jobs_search — the deeper view behind a search result.\n\n**Input:**\n- `job_id`: The exact ID string from the `id` field of a `jobs_search` result.\n- `result_item_id`: The matching occurrence ID from that result's `resultItemId` field, when available.\n\n**Output:**\nComplete job details: description, skills, benefits, requirements, salary benchmark, resume match,\nH-1B and E-Verify signals, job-trust analysis, and application link. A posting that passed the\nfully-remote check carries `remoteCheck`: the posting lines that make the role remote and where\nthe employee may work from, or an unknown scope when the posting does not say. `repostHistory` appears\nonly when earlier copies of the posting closed one after another before this one opened: the date\nFoundRole first saw it, how many times it was reposted under a new link (0 when only the same link came\nback), and the same fact as one sentence. Its absence does not mean the posting is new. It is a fact\nabout the posting, not part of the job-trust grade. `experienceMonths` is the work experience the posting\nrequires. `preferredExperienceMonths` is the experience the posting only prefers: a plus, not a requirement.\nPersonalized and extended insight fields follow the authenticated user's current entitlements.\n\nThe pay estimate, the real-or-ghost grade, the remote check and the visa records are FoundRole's own\nfigures: each carries `source`, `basis` (what it is computed from) and `methodologyUrl`, the FoundRole\npage that explains how it is computed. knowledge_search returns the same explanation. A false\nh1bSponsor or eVerify means no record was found in those files, not that the employer does not sponsor;\na job whose employer FoundRole could not identify carries no visa fields.\n",
        inputSchema: {
          type: "object",
          properties: {
            job_id: {
              type: "string",
              minLength: 1,
              description:
                "The unique identifier of the job from jobs_search results",
            },
            result_item_id: {
              type: "string",
              description:
                "The result occurrence ID returned with the selected job",
            },
          },
          required: ["job_id"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            job: {
              type: "object",
              required: ["id"],
              properties: {
                id: {
                  type: "string",
                },
                title: {
                  type: ["string", "null"],
                },
                companyName: {
                  type: ["string", "null"],
                },
                location: {
                  type: ["string", "null"],
                },
                salary: {
                  type: ["string", "null"],
                },
                url: {
                  type: ["string", "null"],
                },
                logoUrl: {
                  type: ["string", "null"],
                },
                link: {
                  type: ["string", "null"],
                },
                description: {
                  type: ["string", "null"],
                },
                skills: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                },
                benefits: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                },
                bonuses: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                },
                requirements: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                },
                employmentType: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                },
                workLocationType: {
                  type: ["string", "null"],
                },
                estimatedSalary: {
                  type: ["object", "null"],
                  properties: {
                    median: {
                      type: ["number", "null"],
                    },
                    p25: {
                      type: ["number", "null"],
                    },
                    p75: {
                      type: ["number", "null"],
                    },
                    min: {
                      type: ["number", "null"],
                    },
                    max: {
                      type: ["number", "null"],
                    },
                    currency: {
                      type: ["string", "null"],
                    },
                    sampleSize: {
                      type: ["integer", "null"],
                    },
                    basedOn: {
                      type: ["string", "null"],
                    },
                    updatedAt: {
                      type: ["string", "null"],
                    },
                    source: {
                      type: "string",
                      enum: ["FoundRole"],
                    },
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                  },
                },
                salaryBand: {
                  type: ["object", "null"],
                  properties: {
                    min: {
                      type: "number",
                    },
                    max: {
                      type: "number",
                    },
                  },
                },
                companySize: {
                  type: ["string", "null"],
                },
                companyWebsite: {
                  type: ["string", "null"],
                },
                category: {
                  type: ["string", "null"],
                },
                subcategory: {
                  type: ["string", "null"],
                },
                postedAt: {
                  type: ["string", "null"],
                },
                insights: {
                  type: ["object", "null"],
                  properties: {
                    match: {
                      type: ["object", "null"],
                      properties: {
                        score: {
                          type: ["integer", "null"],
                        },
                        grade: {
                          type: ["string", "null"],
                        },
                        gradeConfidence: {
                          type: ["string", "null"],
                        },
                        gradeReasons: {
                          type: "array",
                          items: {
                            type: "object",
                            properties: {
                              code: {
                                type: "string",
                              },
                              severity: {
                                type: "string",
                              },
                              params: {
                                type: ["object", "null"],
                              },
                              ceilingGrade: {
                                type: ["string", "null"],
                              },
                            },
                          },
                        },
                        insufficientData: {
                          type: "boolean",
                        },
                        unscoredReason: {
                          type: ["string", "null"],
                          enum: ["THIN_POSTING", "NOT_COMPARED", null],
                        },
                        matchedCount: {
                          type: "integer",
                        },
                        missingRequired: {
                          type: "array",
                          items: {
                            type: "string",
                          },
                        },
                        missingRequiredTotal: {
                          type: "integer",
                        },
                        requiredTotal: {
                          type: "integer",
                        },
                        matchedRequiredCount: {
                          type: "integer",
                        },
                        missingNice: {
                          type: "array",
                          items: {
                            type: "string",
                          },
                        },
                        missingNiceTotal: {
                          type: "integer",
                        },
                        seniorityMatch: {
                          type: ["string", "null"],
                        },
                        breakdown: {
                          type: ["object", "null"],
                          properties: {
                            skillScore: {
                              type: ["number", "null"],
                            },
                            userRank: {
                              type: ["integer", "null"],
                            },
                            jobRank: {
                              type: ["integer", "null"],
                            },
                            userTrack: {
                              type: ["string", "null"],
                            },
                            jobTrack: {
                              type: ["string", "null"],
                            },
                            scoredSkillCount: {
                              type: ["integer", "null"],
                            },
                            alignmentKind: {
                              type: ["string", "null"],
                            },
                            jobCareerProfileId: {
                              type: ["integer", "null"],
                            },
                            jobCareerSpecializationId: {
                              type: ["integer", "null"],
                            },
                          },
                        },
                      },
                    },
                    h1bSponsor: {
                      type: ["boolean", "null"],
                    },
                    employerFilingHistory: {
                      type: ["object", "null"],
                      properties: {
                        id: {
                          type: "string",
                        },
                        subject: {
                          type: ["object", "null"],
                          properties: {
                            id: {
                              type: "string",
                            },
                            domainDictionaryId: {
                              type: "string",
                            },
                            name: {
                              type: "string",
                            },
                            domain: {
                              type: "string",
                            },
                          },
                        },
                        attribution: {
                          type: "string",
                          enum: ["FILED_BY"],
                        },
                        bindingStatus: {
                          type: "string",
                          enum: ["LEGACY_UNREVIEWED", "UNRESOLVED"],
                        },
                        availability: {
                          type: "string",
                          enum: [
                            "AVAILABLE",
                            "NO_FILINGS",
                            "UNRESOLVED_EMPLOYER",
                            "NOT_READY",
                          ],
                        },
                        coverage: {
                          type: "array",
                          items: {
                            type: "object",
                            properties: {
                              id: {
                                type: "string",
                              },
                              fiscalYear: {
                                type: "integer",
                              },
                              quarter: {
                                type: "integer",
                              },
                            },
                          },
                        },
                        currentPeriod: {
                          type: ["object", "null"],
                          properties: {
                            id: {
                              type: "string",
                            },
                            label: {
                              type: "string",
                            },
                            startFiscalYear: {
                              type: "integer",
                            },
                            startQuarter: {
                              type: "integer",
                            },
                            endFiscalYear: {
                              type: "integer",
                            },
                            endQuarter: {
                              type: "integer",
                            },
                            coveredQuarters: {
                              type: "array",
                              items: {
                                type: "object",
                                properties: {
                                  id: {
                                    type: "string",
                                  },
                                  fiscalYear: {
                                    type: "integer",
                                  },
                                  quarter: {
                                    type: "integer",
                                  },
                                },
                              },
                            },
                            complete: {
                              type: "boolean",
                            },
                          },
                        },
                        current: {
                          type: ["object", "null"],
                          properties: {
                            id: {
                              type: "string",
                            },
                            filings: {
                              type: "integer",
                            },
                            workerPositions: {
                              type: "integer",
                            },
                          },
                        },
                        history: {
                          type: "object",
                          properties: {
                            id: {
                              type: "string",
                            },
                            access: {
                              type: "string",
                              enum: ["AVAILABLE", "RESTRICTED", "UNAVAILABLE"],
                            },
                            points: {
                              type: ["array", "null"],
                              items: {
                                type: "object",
                                properties: {
                                  id: {
                                    type: "string",
                                  },
                                  filings: {
                                    type: "integer",
                                  },
                                  workerPositions: {
                                    type: "integer",
                                  },
                                  period: {
                                    type: ["object", "null"],
                                    properties: {
                                      id: {
                                        type: "string",
                                      },
                                      label: {
                                        type: "string",
                                      },
                                      startFiscalYear: {
                                        type: "integer",
                                      },
                                      startQuarter: {
                                        type: "integer",
                                      },
                                      endFiscalYear: {
                                        type: "integer",
                                      },
                                      endQuarter: {
                                        type: "integer",
                                      },
                                      coveredQuarters: {
                                        type: "array",
                                        items: {
                                          type: "object",
                                          properties: {
                                            id: {
                                              type: "string",
                                            },
                                            fiscalYear: {
                                              type: "integer",
                                            },
                                            quarter: {
                                              type: "integer",
                                            },
                                          },
                                        },
                                      },
                                      complete: {
                                        type: "boolean",
                                      },
                                    },
                                  },
                                },
                              },
                            },
                          },
                        },
                        wageLevel: {
                          type: "object",
                          properties: {
                            id: {
                              type: "string",
                            },
                            period: {
                              type: ["object", "null"],
                              properties: {
                                id: {
                                  type: "string",
                                },
                                label: {
                                  type: "string",
                                },
                                startFiscalYear: {
                                  type: "integer",
                                },
                                startQuarter: {
                                  type: "integer",
                                },
                                endFiscalYear: {
                                  type: "integer",
                                },
                                endQuarter: {
                                  type: "integer",
                                },
                                coveredQuarters: {
                                  type: "array",
                                  items: {
                                    type: "object",
                                    properties: {
                                      id: {
                                        type: "string",
                                      },
                                      fiscalYear: {
                                        type: "integer",
                                      },
                                      quarter: {
                                        type: "integer",
                                      },
                                    },
                                  },
                                },
                                complete: {
                                  type: "boolean",
                                },
                              },
                            },
                            sampleSize: {
                              type: "integer",
                            },
                            availability: {
                              type: "string",
                              enum: [
                                "AVAILABLE",
                                "NO_FILINGS",
                                "INSUFFICIENT_SAMPLE",
                                "NOT_STATED",
                                "NOT_READY",
                                "UNRESOLVED_EMPLOYER",
                              ],
                            },
                            breakdown: {
                              type: ["object", "null"],
                              properties: {
                                level1Pct: {
                                  type: ["number", "null"],
                                },
                                level2Pct: {
                                  type: ["number", "null"],
                                },
                                level3Pct: {
                                  type: ["number", "null"],
                                },
                                level4Pct: {
                                  type: ["number", "null"],
                                },
                                notStatedPct: {
                                  type: ["number", "null"],
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                    h1bPetitions: {
                      type: ["object", "null"],
                      properties: {
                        count: {
                          type: ["integer", "null"],
                        },
                        workers: {
                          type: ["integer", "null"],
                        },
                        fiscalPeriod: {
                          type: ["string", "null"],
                        },
                      },
                    },
                    eVerify: {
                      type: ["boolean", "null"],
                    },
                    ghostScore: {
                      type: ["object", "null"],
                      properties: {
                        grade: {
                          type: ["string", "null"],
                        },
                        confidence: {
                          type: ["string", "null"],
                        },
                        reasons: {
                          type: "array",
                          items: {
                            type: "object",
                            properties: {
                              code: {
                                type: "string",
                              },
                              severity: {
                                type: "string",
                              },
                              params: {
                                type: ["object", "null"],
                              },
                            },
                          },
                        },
                        source: {
                          type: "string",
                          enum: ["FoundRole"],
                        },
                        basis: {
                          type: "string",
                        },
                        methodologyUrl: {
                          type: "string",
                        },
                      },
                    },
                    visaProvenance: {
                      type: ["object", "null"],
                      properties: {
                        source: {
                          type: "string",
                          enum: ["FoundRole"],
                        },
                        basis: {
                          type: "string",
                        },
                        methodologyUrl: {
                          type: "string",
                        },
                        falseMeans: {
                          type: "string",
                        },
                      },
                    },
                    h1bHistory: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          fiscalPeriod: {
                            type: "string",
                          },
                          petitions: {
                            type: "integer",
                          },
                          workers: {
                            type: "integer",
                          },
                        },
                      },
                    },
                  },
                },
                source: {
                  type: "string",
                  enum: ["external", "foundrole"],
                },
                lastSeenAt: {
                  type: ["string", "null"],
                },
                resultItemId: {
                  type: ["string", "null"],
                },
                remoteCheck: {
                  type: ["object", "null"],
                  properties: {
                    quotes: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          source: {
                            type: "string",
                          },
                          text: {
                            type: ["string", "null"],
                          },
                        },
                      },
                    },
                    workFrom: {
                      type: "object",
                      properties: {
                        scope: {
                          type: "string",
                        },
                        allowedPlaces: {
                          type: "array",
                          items: {
                            type: "string",
                          },
                        },
                        excludedPlaces: {
                          type: "array",
                          items: {
                            type: "string",
                          },
                        },
                        quotes: {
                          type: "array",
                          items: {
                            type: "object",
                            properties: {
                              source: {
                                type: "string",
                              },
                              text: {
                                type: ["string", "null"],
                              },
                            },
                          },
                        },
                      },
                    },
                    source: {
                      type: "string",
                      enum: ["FoundRole"],
                    },
                    basis: {
                      type: "string",
                    },
                    methodologyUrl: {
                      type: "string",
                    },
                  },
                },
                repostHistory: {
                  type: ["object", "null"],
                  properties: {
                    firstSeenAt: {
                      type: "string",
                      format: "date",
                    },
                    repostCount: {
                      type: "integer",
                      minimum: 0,
                    },
                    summary: {
                      type: "string",
                    },
                  },
                },
              },
            },
            statusOrder: {
              type: "array",
              items: {
                type: "string",
              },
            },
            trackerWebUrl: {
              type: "string",
            },
            studioUrl: {
              type: ["string", "null"],
            },
            trackedJob: {
              type: ["object", "null"],
            },
            tailoringUrl: {
              type: ["string", "null"],
            },
            coverLetterUrl: {
              type: ["string", "null"],
            },
            tailoringSubject: {
              type: ["string", "null"],
            },
            coverLetterSubject: {
              type: ["string", "null"],
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: false,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "jobs_analyze_external",
        title: "Analyze a job from another site",
        description:
          "Analyzes one job found outside FoundRole using the authenticated user's FoundRole profile and the same\nsignals used for FoundRole jobs: resume match, missing skills, H-1B sponsorship history, E-Verify,\nghost-job risk, posted compensation, and market salary estimates. tracker_add saves the posting when\nthe user asks to save without analysis.\n\nThe input represents the direct posting URL and all job content already available in the conversation.\nThe five text identity fields are required; every structured fact field is optional, with a fact the\nsource does not state simply omitted (or null). The optional `client_extraction` object carries\nevidence-backed skills, technology, benefits, bonuses, seniority, industry, management, clearance,\nvisa, and remote-scope labels when source excerpts for them exist. FoundRole validates the evidence,\nstores the client extraction separately, derives missing deterministic facts, and reports which\nvalues were provided, derived, accepted, rejected, or remain unknown.\n\nThe output includes `comparisonRef`, the exact value by which jobs_compare takes this job. The analysis is a\ndecision aid, not a guarantee about sponsorship, legitimacy, compensation, or hiring outcome.\n",
        inputSchema: {
          type: "object",
          properties: {
            url: {
              type: "string",
              description:
                "Direct URL of the specific job posting; a company homepage is invalid",
            },
            company_name: {
              type: "string",
              description: "Company name from the posting",
            },
            title_name: {
              type: "string",
              description: "Job title from the posting",
            },
            location_name: {
              type: "string",
              description:
                "Location text from the posting, including Remote when stated",
            },
            description: {
              type: "string",
              description:
                "Complete posting text available in the conversation; a source summary is valid only when no fuller posting text is available",
            },
            posted_at: {
              type: ["string", "null"],
              format: "date-time",
              description:
                "Posting date as ISO 8601, when the source states it",
            },
            salary_min_value: {
              type: ["number", "null"],
              description: "Salary range minimum, when stated",
            },
            salary_max_value: {
              type: ["number", "null"],
              description: "Salary range maximum, when stated",
            },
            salary_value: {
              type: ["number", "null"],
              description:
                "Single salary amount, when the posting gives one figure instead of a range",
            },
            salary_type: {
              type: ["string", "null"],
              enum: [null, "year", "month", "week", "day", "hour"],
              description: "Salary period: year, month, week, day, hour",
            },
            salary_currency: {
              type: ["string", "null"],
              description: "ISO 4217 salary currency code, when stated",
            },
            employment_type: {
              type: ["array", "null"],
              items: {
                type: "string",
                enum: [
                  "full_time",
                  "part_time",
                  "contractor",
                  "temporary",
                  "intern",
                  "volunteer",
                  "per_diem",
                  "other",
                ],
              },
              description:
                "Employment types: full_time, part_time, contractor, temporary, intern, volunteer, per_diem, other",
            },
            work_location_type: {
              type: ["string", "null"],
              enum: [null, "on_site", "remote", "hybrid"],
              description: "Work arrangement: on_site, remote, hybrid",
            },
            education_requirements: {
              type: ["array", "null"],
              items: {
                type: "string",
                enum: [
                  "no_requirements",
                  "high_school",
                  "associate_degree",
                  "bachelor_degree",
                  "professional_certificate",
                  "postgraduate_degree",
                ],
              },
              description:
                "Education requirements: no_requirements, high_school, associate_degree, bachelor_degree, professional_certificate, postgraduate_degree",
            },
            experience_months: {
              type: ["integer", "null"],
              description:
                "Minimum required experience in months, when stated as a requirement",
            },
            preferred_experience_months: {
              type: ["integer", "null"],
              description:
                "Preferred or nice-to-have experience in months, when the posting only prefers it",
            },
            client_extraction: {
              type: ["object", "null"],
              properties: {
                skills: {
                  type: ["array", "null"],
                  maxItems: 50,
                  items: {
                    type: "object",
                    properties: {
                      value: {
                        type: "string",
                        minLength: 1,
                        maxLength: 255,
                      },
                      evidence: {
                        type: "string",
                        minLength: 8,
                        maxLength: 500,
                      },
                      importance: {
                        type: "string",
                        enum: ["required", "preferred", "mentioned"],
                      },
                    },
                    required: ["value", "evidence", "importance"],
                    additionalProperties: false,
                  },
                },
                tech_stack: {
                  type: ["array", "null"],
                  maxItems: 30,
                  items: {
                    type: "object",
                    properties: {
                      value: {
                        type: "string",
                        minLength: 1,
                        maxLength: 255,
                      },
                      evidence: {
                        type: "string",
                        minLength: 8,
                        maxLength: 500,
                      },
                    },
                    required: ["value", "evidence"],
                    additionalProperties: false,
                  },
                },
                benefits: {
                  type: ["array", "null"],
                  maxItems: 30,
                  items: {
                    type: "object",
                    properties: {
                      value: {
                        type: "string",
                        minLength: 1,
                        maxLength: 255,
                      },
                      evidence: {
                        type: "string",
                        minLength: 8,
                        maxLength: 500,
                      },
                    },
                    required: ["value", "evidence"],
                    additionalProperties: false,
                  },
                },
                bonuses: {
                  type: ["array", "null"],
                  maxItems: 20,
                  items: {
                    type: "object",
                    properties: {
                      value: {
                        type: "string",
                        minLength: 1,
                        maxLength: 255,
                      },
                      evidence: {
                        type: "string",
                        minLength: 8,
                        maxLength: 500,
                      },
                    },
                    required: ["value", "evidence"],
                    additionalProperties: false,
                  },
                },
                seniority: {
                  type: ["object", "null"],
                  properties: {
                    value: {
                      type: "string",
                      minLength: 1,
                      maxLength: 255,
                    },
                    evidence: {
                      type: "string",
                      minLength: 8,
                      maxLength: 500,
                    },
                  },
                  required: ["value", "evidence"],
                  additionalProperties: false,
                },
                industry: {
                  type: ["object", "null"],
                  properties: {
                    value: {
                      type: "string",
                      minLength: 1,
                      maxLength: 255,
                    },
                    evidence: {
                      type: "string",
                      minLength: 8,
                      maxLength: 500,
                    },
                  },
                  required: ["value", "evidence"],
                  additionalProperties: false,
                },
                management: {
                  type: ["object", "null"],
                  properties: {
                    value: {
                      type: "boolean",
                    },
                    evidence: {
                      type: "string",
                      minLength: 8,
                      maxLength: 500,
                    },
                  },
                  required: ["value", "evidence"],
                  additionalProperties: false,
                },
                security_clearance: {
                  type: ["object", "null"],
                  properties: {
                    value: {
                      type: "boolean",
                    },
                    evidence: {
                      type: "string",
                      minLength: 8,
                      maxLength: 500,
                    },
                  },
                  required: ["value", "evidence"],
                  additionalProperties: false,
                },
                visa_sponsorship: {
                  type: ["object", "null"],
                  properties: {
                    value: {
                      type: "string",
                      enum: ["offered", "not_offered", "conditional"],
                    },
                    evidence: {
                      type: "string",
                      minLength: 8,
                      maxLength: 500,
                    },
                  },
                  required: ["value", "evidence"],
                  additionalProperties: false,
                },
                remote_scope: {
                  type: ["object", "null"],
                  properties: {
                    value: {
                      type: "string",
                      minLength: 1,
                      maxLength: 255,
                    },
                    evidence: {
                      type: "string",
                      minLength: 8,
                      maxLength: 500,
                    },
                  },
                  required: ["value", "evidence"],
                  additionalProperties: false,
                },
              },
              additionalProperties: false,
              description:
                "Evidence-backed facts extracted by the client model from the posting; non-null evidence is a short source excerpt rather than an inference. Fields absent from the source are omitted or null.",
            },
          },
          required: [
            "url",
            "company_name",
            "title_name",
            "location_name",
            "description",
          ],
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            mode: {
              type: "string",
              enum: ["analysis"],
            },
            jobs: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  id: {
                    type: "string",
                  },
                  title: {
                    type: ["string", "null"],
                  },
                  companyName: {
                    type: ["string", "null"],
                  },
                  location: {
                    type: ["string", "null"],
                  },
                  salary: {
                    type: ["string", "null"],
                  },
                  url: {
                    type: ["string", "null"],
                  },
                  logoUrl: {
                    type: ["string", "null"],
                  },
                  link: {
                    type: ["string", "null"],
                  },
                  description: {
                    type: ["string", "null"],
                  },
                  skills: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  benefits: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  bonuses: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  requirements: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  employmentType: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  workLocationType: {
                    type: ["string", "null"],
                  },
                  estimatedSalary: {
                    type: ["object", "null"],
                    properties: {
                      median: {
                        type: ["number", "null"],
                      },
                      p25: {
                        type: ["number", "null"],
                      },
                      p75: {
                        type: ["number", "null"],
                      },
                      min: {
                        type: ["number", "null"],
                      },
                      max: {
                        type: ["number", "null"],
                      },
                      currency: {
                        type: ["string", "null"],
                      },
                      sampleSize: {
                        type: ["integer", "null"],
                      },
                      basedOn: {
                        type: ["string", "null"],
                      },
                      updatedAt: {
                        type: ["string", "null"],
                      },
                      source: {
                        type: "string",
                        enum: ["FoundRole"],
                      },
                      basis: {
                        type: "string",
                      },
                      methodologyUrl: {
                        type: "string",
                      },
                    },
                  },
                  salaryBand: {
                    type: ["object", "null"],
                    properties: {
                      min: {
                        type: "number",
                      },
                      max: {
                        type: "number",
                      },
                    },
                  },
                  companySize: {
                    type: ["string", "null"],
                  },
                  companyWebsite: {
                    type: ["string", "null"],
                  },
                  category: {
                    type: ["string", "null"],
                  },
                  subcategory: {
                    type: ["string", "null"],
                  },
                  postedAt: {
                    type: ["string", "null"],
                  },
                  insights: {
                    type: ["object", "null"],
                    properties: {
                      match: {
                        type: ["object", "null"],
                        properties: {
                          score: {
                            type: ["integer", "null"],
                          },
                          grade: {
                            type: ["string", "null"],
                          },
                          gradeConfidence: {
                            type: ["string", "null"],
                          },
                          gradeReasons: {
                            type: "array",
                            items: {
                              type: "object",
                              properties: {
                                code: {
                                  type: "string",
                                },
                                severity: {
                                  type: "string",
                                },
                                params: {
                                  type: ["object", "null"],
                                },
                                ceilingGrade: {
                                  type: ["string", "null"],
                                },
                              },
                            },
                          },
                          insufficientData: {
                            type: "boolean",
                          },
                          unscoredReason: {
                            type: ["string", "null"],
                            enum: ["THIN_POSTING", "NOT_COMPARED", null],
                          },
                          matchedCount: {
                            type: "integer",
                          },
                          missingRequired: {
                            type: "array",
                            items: {
                              type: "string",
                            },
                          },
                          missingRequiredTotal: {
                            type: "integer",
                          },
                          requiredTotal: {
                            type: "integer",
                          },
                          matchedRequiredCount: {
                            type: "integer",
                          },
                          missingNice: {
                            type: "array",
                            items: {
                              type: "string",
                            },
                          },
                          missingNiceTotal: {
                            type: "integer",
                          },
                          seniorityMatch: {
                            type: ["string", "null"],
                          },
                          breakdown: {
                            type: ["object", "null"],
                            properties: {
                              skillScore: {
                                type: ["number", "null"],
                              },
                              userRank: {
                                type: ["integer", "null"],
                              },
                              jobRank: {
                                type: ["integer", "null"],
                              },
                              userTrack: {
                                type: ["string", "null"],
                              },
                              jobTrack: {
                                type: ["string", "null"],
                              },
                              scoredSkillCount: {
                                type: ["integer", "null"],
                              },
                              alignmentKind: {
                                type: ["string", "null"],
                              },
                              jobCareerProfileId: {
                                type: ["integer", "null"],
                              },
                              jobCareerSpecializationId: {
                                type: ["integer", "null"],
                              },
                            },
                          },
                        },
                      },
                      h1bSponsor: {
                        type: ["boolean", "null"],
                      },
                      employerFilingHistory: {
                        type: ["object", "null"],
                        properties: {
                          id: {
                            type: "string",
                          },
                          subject: {
                            type: ["object", "null"],
                            properties: {
                              id: {
                                type: "string",
                              },
                              domainDictionaryId: {
                                type: "string",
                              },
                              name: {
                                type: "string",
                              },
                              domain: {
                                type: "string",
                              },
                            },
                          },
                          attribution: {
                            type: "string",
                            enum: ["FILED_BY"],
                          },
                          bindingStatus: {
                            type: "string",
                            enum: ["LEGACY_UNREVIEWED", "UNRESOLVED"],
                          },
                          availability: {
                            type: "string",
                            enum: [
                              "AVAILABLE",
                              "NO_FILINGS",
                              "UNRESOLVED_EMPLOYER",
                              "NOT_READY",
                            ],
                          },
                          coverage: {
                            type: "array",
                            items: {
                              type: "object",
                              properties: {
                                id: {
                                  type: "string",
                                },
                                fiscalYear: {
                                  type: "integer",
                                },
                                quarter: {
                                  type: "integer",
                                },
                              },
                            },
                          },
                          currentPeriod: {
                            type: ["object", "null"],
                            properties: {
                              id: {
                                type: "string",
                              },
                              label: {
                                type: "string",
                              },
                              startFiscalYear: {
                                type: "integer",
                              },
                              startQuarter: {
                                type: "integer",
                              },
                              endFiscalYear: {
                                type: "integer",
                              },
                              endQuarter: {
                                type: "integer",
                              },
                              coveredQuarters: {
                                type: "array",
                                items: {
                                  type: "object",
                                  properties: {
                                    id: {
                                      type: "string",
                                    },
                                    fiscalYear: {
                                      type: "integer",
                                    },
                                    quarter: {
                                      type: "integer",
                                    },
                                  },
                                },
                              },
                              complete: {
                                type: "boolean",
                              },
                            },
                          },
                          current: {
                            type: ["object", "null"],
                            properties: {
                              id: {
                                type: "string",
                              },
                              filings: {
                                type: "integer",
                              },
                              workerPositions: {
                                type: "integer",
                              },
                            },
                          },
                          history: {
                            type: "object",
                            properties: {
                              id: {
                                type: "string",
                              },
                              access: {
                                type: "string",
                                enum: [
                                  "AVAILABLE",
                                  "RESTRICTED",
                                  "UNAVAILABLE",
                                ],
                              },
                              points: {
                                type: ["array", "null"],
                                items: {
                                  type: "object",
                                  properties: {
                                    id: {
                                      type: "string",
                                    },
                                    filings: {
                                      type: "integer",
                                    },
                                    workerPositions: {
                                      type: "integer",
                                    },
                                    period: {
                                      type: ["object", "null"],
                                      properties: {
                                        id: {
                                          type: "string",
                                        },
                                        label: {
                                          type: "string",
                                        },
                                        startFiscalYear: {
                                          type: "integer",
                                        },
                                        startQuarter: {
                                          type: "integer",
                                        },
                                        endFiscalYear: {
                                          type: "integer",
                                        },
                                        endQuarter: {
                                          type: "integer",
                                        },
                                        coveredQuarters: {
                                          type: "array",
                                          items: {
                                            type: "object",
                                            properties: {
                                              id: {
                                                type: "string",
                                              },
                                              fiscalYear: {
                                                type: "integer",
                                              },
                                              quarter: {
                                                type: "integer",
                                              },
                                            },
                                          },
                                        },
                                        complete: {
                                          type: "boolean",
                                        },
                                      },
                                    },
                                  },
                                },
                              },
                            },
                          },
                          wageLevel: {
                            type: "object",
                            properties: {
                              id: {
                                type: "string",
                              },
                              period: {
                                type: ["object", "null"],
                                properties: {
                                  id: {
                                    type: "string",
                                  },
                                  label: {
                                    type: "string",
                                  },
                                  startFiscalYear: {
                                    type: "integer",
                                  },
                                  startQuarter: {
                                    type: "integer",
                                  },
                                  endFiscalYear: {
                                    type: "integer",
                                  },
                                  endQuarter: {
                                    type: "integer",
                                  },
                                  coveredQuarters: {
                                    type: "array",
                                    items: {
                                      type: "object",
                                      properties: {
                                        id: {
                                          type: "string",
                                        },
                                        fiscalYear: {
                                          type: "integer",
                                        },
                                        quarter: {
                                          type: "integer",
                                        },
                                      },
                                    },
                                  },
                                  complete: {
                                    type: "boolean",
                                  },
                                },
                              },
                              sampleSize: {
                                type: "integer",
                              },
                              availability: {
                                type: "string",
                                enum: [
                                  "AVAILABLE",
                                  "NO_FILINGS",
                                  "INSUFFICIENT_SAMPLE",
                                  "NOT_STATED",
                                  "NOT_READY",
                                  "UNRESOLVED_EMPLOYER",
                                ],
                              },
                              breakdown: {
                                type: ["object", "null"],
                                properties: {
                                  level1Pct: {
                                    type: ["number", "null"],
                                  },
                                  level2Pct: {
                                    type: ["number", "null"],
                                  },
                                  level3Pct: {
                                    type: ["number", "null"],
                                  },
                                  level4Pct: {
                                    type: ["number", "null"],
                                  },
                                  notStatedPct: {
                                    type: ["number", "null"],
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                      h1bPetitions: {
                        type: ["object", "null"],
                        properties: {
                          count: {
                            type: ["integer", "null"],
                          },
                          workers: {
                            type: ["integer", "null"],
                          },
                          fiscalPeriod: {
                            type: ["string", "null"],
                          },
                        },
                      },
                      eVerify: {
                        type: ["boolean", "null"],
                      },
                      ghostScore: {
                        type: ["object", "null"],
                        properties: {
                          grade: {
                            type: ["string", "null"],
                          },
                          confidence: {
                            type: ["string", "null"],
                          },
                          reasons: {
                            type: "array",
                            items: {
                              type: "object",
                              properties: {
                                code: {
                                  type: "string",
                                },
                                severity: {
                                  type: "string",
                                },
                                params: {
                                  type: ["object", "null"],
                                },
                              },
                            },
                          },
                          source: {
                            type: "string",
                            enum: ["FoundRole"],
                          },
                          basis: {
                            type: "string",
                          },
                          methodologyUrl: {
                            type: "string",
                          },
                        },
                      },
                      visaProvenance: {
                        type: ["object", "null"],
                        properties: {
                          source: {
                            type: "string",
                            enum: ["FoundRole"],
                          },
                          basis: {
                            type: "string",
                          },
                          methodologyUrl: {
                            type: "string",
                          },
                          falseMeans: {
                            type: "string",
                          },
                        },
                      },
                      h1bHistory: {
                        type: "array",
                        items: {
                          type: "object",
                          properties: {
                            fiscalPeriod: {
                              type: "string",
                            },
                            petitions: {
                              type: "integer",
                            },
                            workers: {
                              type: "integer",
                            },
                          },
                        },
                      },
                    },
                  },
                  source: {
                    type: "string",
                    enum: ["external", "foundrole"],
                  },
                  lastSeenAt: {
                    type: ["string", "null"],
                  },
                  comparisonRef: {
                    type: "string",
                  },
                  trackerInput: {
                    type: ["object", "null"],
                    properties: {
                      url: {
                        type: "string",
                      },
                      company_name: {
                        type: "string",
                      },
                      title_name: {
                        type: "string",
                      },
                      location_name: {
                        type: ["string", "null"],
                      },
                      description: {
                        type: "string",
                      },
                      posted_at: {
                        type: ["string", "null"],
                      },
                      salary_min_value: {
                        type: ["number", "null"],
                      },
                      salary_max_value: {
                        type: ["number", "null"],
                      },
                      salary_value: {
                        type: ["number", "null"],
                      },
                      salary_type: {
                        type: ["string", "null"],
                      },
                      salary_currency: {
                        type: ["string", "null"],
                      },
                      employment_type: {
                        type: ["array", "null"],
                        items: {
                          type: "string",
                        },
                      },
                      work_location_type: {
                        type: ["string", "null"],
                      },
                      education_requirements: {
                        type: ["array", "null"],
                        items: {
                          type: "string",
                        },
                      },
                      experience_months: {
                        type: ["integer", "null"],
                      },
                      preferred_experience_months: {
                        type: ["integer", "null"],
                      },
                      client_extraction: {
                        type: "object",
                        properties: {
                          skills: {
                            type: ["array", "null"],
                            maxItems: 50,
                            items: {
                              type: "object",
                              properties: {
                                value: {
                                  type: "string",
                                  minLength: 1,
                                  maxLength: 255,
                                },
                                evidence: {
                                  type: "string",
                                  minLength: 8,
                                  maxLength: 500,
                                },
                                importance: {
                                  type: "string",
                                  enum: ["required", "preferred", "mentioned"],
                                },
                              },
                              required: ["value", "evidence", "importance"],
                              additionalProperties: false,
                            },
                          },
                          tech_stack: {
                            type: ["array", "null"],
                            maxItems: 30,
                            items: {
                              type: "object",
                              properties: {
                                value: {
                                  type: "string",
                                  minLength: 1,
                                  maxLength: 255,
                                },
                                evidence: {
                                  type: "string",
                                  minLength: 8,
                                  maxLength: 500,
                                },
                              },
                              required: ["value", "evidence"],
                              additionalProperties: false,
                            },
                          },
                          benefits: {
                            type: ["array", "null"],
                            maxItems: 30,
                            items: {
                              type: "object",
                              properties: {
                                value: {
                                  type: "string",
                                  minLength: 1,
                                  maxLength: 255,
                                },
                                evidence: {
                                  type: "string",
                                  minLength: 8,
                                  maxLength: 500,
                                },
                              },
                              required: ["value", "evidence"],
                              additionalProperties: false,
                            },
                          },
                          bonuses: {
                            type: ["array", "null"],
                            maxItems: 20,
                            items: {
                              type: "object",
                              properties: {
                                value: {
                                  type: "string",
                                  minLength: 1,
                                  maxLength: 255,
                                },
                                evidence: {
                                  type: "string",
                                  minLength: 8,
                                  maxLength: 500,
                                },
                              },
                              required: ["value", "evidence"],
                              additionalProperties: false,
                            },
                          },
                          seniority: {
                            type: ["object", "null"],
                            properties: {
                              value: {
                                type: "string",
                                minLength: 1,
                                maxLength: 255,
                              },
                              evidence: {
                                type: "string",
                                minLength: 8,
                                maxLength: 500,
                              },
                            },
                            required: ["value", "evidence"],
                            additionalProperties: false,
                          },
                          industry: {
                            type: ["object", "null"],
                            properties: {
                              value: {
                                type: "string",
                                minLength: 1,
                                maxLength: 255,
                              },
                              evidence: {
                                type: "string",
                                minLength: 8,
                                maxLength: 500,
                              },
                            },
                            required: ["value", "evidence"],
                            additionalProperties: false,
                          },
                          management: {
                            type: ["object", "null"],
                            properties: {
                              value: {
                                type: "boolean",
                              },
                              evidence: {
                                type: "string",
                                minLength: 8,
                                maxLength: 500,
                              },
                            },
                            required: ["value", "evidence"],
                            additionalProperties: false,
                          },
                          security_clearance: {
                            type: ["object", "null"],
                            properties: {
                              value: {
                                type: "boolean",
                              },
                              evidence: {
                                type: "string",
                                minLength: 8,
                                maxLength: 500,
                              },
                            },
                            required: ["value", "evidence"],
                            additionalProperties: false,
                          },
                          visa_sponsorship: {
                            type: ["object", "null"],
                            properties: {
                              value: {
                                type: "string",
                                enum: ["offered", "not_offered", "conditional"],
                              },
                              evidence: {
                                type: "string",
                                minLength: 8,
                                maxLength: 500,
                              },
                            },
                            required: ["value", "evidence"],
                            additionalProperties: false,
                          },
                          remote_scope: {
                            type: ["object", "null"],
                            properties: {
                              value: {
                                type: "string",
                                minLength: 1,
                                maxLength: 255,
                              },
                              evidence: {
                                type: "string",
                                minLength: 8,
                                maxLength: 500,
                              },
                            },
                            required: ["value", "evidence"],
                            additionalProperties: false,
                          },
                        },
                      },
                    },
                  },
                  trackedJob: {
                    type: ["object", "null"],
                  },
                },
                required: ["id", "source", "comparisonRef"],
              },
            },
            providedFields: {
              type: "array",
              items: {
                type: "string",
              },
            },
            derivedFields: {
              type: "array",
              items: {
                type: "string",
              },
            },
            unknownFields: {
              type: "array",
              items: {
                type: "string",
              },
            },
            clientExtraction: {
              type: ["object", "null"],
              properties: {
                recordId: {
                  type: "string",
                },
                schemaVersion: {
                  type: "integer",
                },
                acceptedFields: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                },
                rejectedFields: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                },
              },
            },
            statusOrder: {
              type: "array",
              items: {
                type: "string",
              },
            },
            trackerWebUrl: {
              type: "string",
            },
            studioUrl: {
              type: ["string", "null"],
            },
          },
          required: [
            "mode",
            "jobs",
            "providedFields",
            "derivedFields",
            "unknownFields",
            "clientExtraction",
            "statusOrder",
            "trackerWebUrl",
          ],
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: false,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "jobs_compare",
        title: "Compare jobs",
        description:
          "Compares 2 to 4 jobs side by side using the same FoundRole analysis fields: resume match, missing skills,\nH-1B and E-Verify signals, ghost-job risk, posted pay, and market salary estimates.\n\n`comparison_refs` accepts exact FoundRole job IDs returned by jobs_search and exact external\n`comparisonRef` URLs returned by jobs_analyze_external. An outside URL that has not been through\njobs_analyze_external cannot be compared, because FoundRole does not have its posting facts. The jobs of the\nanswer stand in the order of the references, and a list that repeats a reference is refused. One posting found\nby two searches has two IDs, and passing both compares it with itself.\n",
        inputSchema: {
          type: "object",
          properties: {
            comparison_refs: {
              type: "array",
              minItems: 2,
              maxItems: 4,
              items: {
                type: "string",
              },
              description:
                "2 to 4 exact FoundRole job IDs or external comparisonRef URLs",
            },
          },
          required: ["comparison_refs"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            mode: {
              type: "string",
              enum: ["comparison"],
            },
            jobs: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  id: {
                    type: "string",
                  },
                  title: {
                    type: ["string", "null"],
                  },
                  companyName: {
                    type: ["string", "null"],
                  },
                  location: {
                    type: ["string", "null"],
                  },
                  salary: {
                    type: ["string", "null"],
                  },
                  url: {
                    type: ["string", "null"],
                  },
                  logoUrl: {
                    type: ["string", "null"],
                  },
                  link: {
                    type: ["string", "null"],
                  },
                  description: {
                    type: ["string", "null"],
                  },
                  skills: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  benefits: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  bonuses: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  requirements: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  employmentType: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  workLocationType: {
                    type: ["string", "null"],
                  },
                  estimatedSalary: {
                    type: ["object", "null"],
                    properties: {
                      median: {
                        type: ["number", "null"],
                      },
                      p25: {
                        type: ["number", "null"],
                      },
                      p75: {
                        type: ["number", "null"],
                      },
                      min: {
                        type: ["number", "null"],
                      },
                      max: {
                        type: ["number", "null"],
                      },
                      currency: {
                        type: ["string", "null"],
                      },
                      sampleSize: {
                        type: ["integer", "null"],
                      },
                      basedOn: {
                        type: ["string", "null"],
                      },
                      updatedAt: {
                        type: ["string", "null"],
                      },
                      source: {
                        type: "string",
                        enum: ["FoundRole"],
                      },
                      basis: {
                        type: "string",
                      },
                      methodologyUrl: {
                        type: "string",
                      },
                    },
                  },
                  salaryBand: {
                    type: ["object", "null"],
                    properties: {
                      min: {
                        type: "number",
                      },
                      max: {
                        type: "number",
                      },
                    },
                  },
                  companySize: {
                    type: ["string", "null"],
                  },
                  companyWebsite: {
                    type: ["string", "null"],
                  },
                  category: {
                    type: ["string", "null"],
                  },
                  subcategory: {
                    type: ["string", "null"],
                  },
                  postedAt: {
                    type: ["string", "null"],
                  },
                  insights: {
                    type: ["object", "null"],
                    properties: {
                      match: {
                        type: ["object", "null"],
                        properties: {
                          score: {
                            type: ["integer", "null"],
                          },
                          grade: {
                            type: ["string", "null"],
                          },
                          gradeConfidence: {
                            type: ["string", "null"],
                          },
                          gradeReasons: {
                            type: "array",
                            items: {
                              type: "object",
                              properties: {
                                code: {
                                  type: "string",
                                },
                                severity: {
                                  type: "string",
                                },
                                params: {
                                  type: ["object", "null"],
                                },
                                ceilingGrade: {
                                  type: ["string", "null"],
                                },
                              },
                            },
                          },
                          insufficientData: {
                            type: "boolean",
                          },
                          unscoredReason: {
                            type: ["string", "null"],
                            enum: ["THIN_POSTING", "NOT_COMPARED", null],
                          },
                          matchedCount: {
                            type: "integer",
                          },
                          missingRequired: {
                            type: "array",
                            items: {
                              type: "string",
                            },
                          },
                          missingRequiredTotal: {
                            type: "integer",
                          },
                          requiredTotal: {
                            type: "integer",
                          },
                          matchedRequiredCount: {
                            type: "integer",
                          },
                          missingNice: {
                            type: "array",
                            items: {
                              type: "string",
                            },
                          },
                          missingNiceTotal: {
                            type: "integer",
                          },
                          seniorityMatch: {
                            type: ["string", "null"],
                          },
                          breakdown: {
                            type: ["object", "null"],
                            properties: {
                              skillScore: {
                                type: ["number", "null"],
                              },
                              userRank: {
                                type: ["integer", "null"],
                              },
                              jobRank: {
                                type: ["integer", "null"],
                              },
                              userTrack: {
                                type: ["string", "null"],
                              },
                              jobTrack: {
                                type: ["string", "null"],
                              },
                              scoredSkillCount: {
                                type: ["integer", "null"],
                              },
                              alignmentKind: {
                                type: ["string", "null"],
                              },
                              jobCareerProfileId: {
                                type: ["integer", "null"],
                              },
                              jobCareerSpecializationId: {
                                type: ["integer", "null"],
                              },
                            },
                          },
                        },
                      },
                      h1bSponsor: {
                        type: ["boolean", "null"],
                      },
                      employerFilingHistory: {
                        type: ["object", "null"],
                        properties: {
                          id: {
                            type: "string",
                          },
                          subject: {
                            type: ["object", "null"],
                            properties: {
                              id: {
                                type: "string",
                              },
                              domainDictionaryId: {
                                type: "string",
                              },
                              name: {
                                type: "string",
                              },
                              domain: {
                                type: "string",
                              },
                            },
                          },
                          attribution: {
                            type: "string",
                            enum: ["FILED_BY"],
                          },
                          bindingStatus: {
                            type: "string",
                            enum: ["LEGACY_UNREVIEWED", "UNRESOLVED"],
                          },
                          availability: {
                            type: "string",
                            enum: [
                              "AVAILABLE",
                              "NO_FILINGS",
                              "UNRESOLVED_EMPLOYER",
                              "NOT_READY",
                            ],
                          },
                          coverage: {
                            type: "array",
                            items: {
                              type: "object",
                              properties: {
                                id: {
                                  type: "string",
                                },
                                fiscalYear: {
                                  type: "integer",
                                },
                                quarter: {
                                  type: "integer",
                                },
                              },
                            },
                          },
                          currentPeriod: {
                            type: ["object", "null"],
                            properties: {
                              id: {
                                type: "string",
                              },
                              label: {
                                type: "string",
                              },
                              startFiscalYear: {
                                type: "integer",
                              },
                              startQuarter: {
                                type: "integer",
                              },
                              endFiscalYear: {
                                type: "integer",
                              },
                              endQuarter: {
                                type: "integer",
                              },
                              coveredQuarters: {
                                type: "array",
                                items: {
                                  type: "object",
                                  properties: {
                                    id: {
                                      type: "string",
                                    },
                                    fiscalYear: {
                                      type: "integer",
                                    },
                                    quarter: {
                                      type: "integer",
                                    },
                                  },
                                },
                              },
                              complete: {
                                type: "boolean",
                              },
                            },
                          },
                          current: {
                            type: ["object", "null"],
                            properties: {
                              id: {
                                type: "string",
                              },
                              filings: {
                                type: "integer",
                              },
                              workerPositions: {
                                type: "integer",
                              },
                            },
                          },
                          history: {
                            type: "object",
                            properties: {
                              id: {
                                type: "string",
                              },
                              access: {
                                type: "string",
                                enum: [
                                  "AVAILABLE",
                                  "RESTRICTED",
                                  "UNAVAILABLE",
                                ],
                              },
                              points: {
                                type: ["array", "null"],
                                items: {
                                  type: "object",
                                  properties: {
                                    id: {
                                      type: "string",
                                    },
                                    filings: {
                                      type: "integer",
                                    },
                                    workerPositions: {
                                      type: "integer",
                                    },
                                    period: {
                                      type: ["object", "null"],
                                      properties: {
                                        id: {
                                          type: "string",
                                        },
                                        label: {
                                          type: "string",
                                        },
                                        startFiscalYear: {
                                          type: "integer",
                                        },
                                        startQuarter: {
                                          type: "integer",
                                        },
                                        endFiscalYear: {
                                          type: "integer",
                                        },
                                        endQuarter: {
                                          type: "integer",
                                        },
                                        coveredQuarters: {
                                          type: "array",
                                          items: {
                                            type: "object",
                                            properties: {
                                              id: {
                                                type: "string",
                                              },
                                              fiscalYear: {
                                                type: "integer",
                                              },
                                              quarter: {
                                                type: "integer",
                                              },
                                            },
                                          },
                                        },
                                        complete: {
                                          type: "boolean",
                                        },
                                      },
                                    },
                                  },
                                },
                              },
                            },
                          },
                          wageLevel: {
                            type: "object",
                            properties: {
                              id: {
                                type: "string",
                              },
                              period: {
                                type: ["object", "null"],
                                properties: {
                                  id: {
                                    type: "string",
                                  },
                                  label: {
                                    type: "string",
                                  },
                                  startFiscalYear: {
                                    type: "integer",
                                  },
                                  startQuarter: {
                                    type: "integer",
                                  },
                                  endFiscalYear: {
                                    type: "integer",
                                  },
                                  endQuarter: {
                                    type: "integer",
                                  },
                                  coveredQuarters: {
                                    type: "array",
                                    items: {
                                      type: "object",
                                      properties: {
                                        id: {
                                          type: "string",
                                        },
                                        fiscalYear: {
                                          type: "integer",
                                        },
                                        quarter: {
                                          type: "integer",
                                        },
                                      },
                                    },
                                  },
                                  complete: {
                                    type: "boolean",
                                  },
                                },
                              },
                              sampleSize: {
                                type: "integer",
                              },
                              availability: {
                                type: "string",
                                enum: [
                                  "AVAILABLE",
                                  "NO_FILINGS",
                                  "INSUFFICIENT_SAMPLE",
                                  "NOT_STATED",
                                  "NOT_READY",
                                  "UNRESOLVED_EMPLOYER",
                                ],
                              },
                              breakdown: {
                                type: ["object", "null"],
                                properties: {
                                  level1Pct: {
                                    type: ["number", "null"],
                                  },
                                  level2Pct: {
                                    type: ["number", "null"],
                                  },
                                  level3Pct: {
                                    type: ["number", "null"],
                                  },
                                  level4Pct: {
                                    type: ["number", "null"],
                                  },
                                  notStatedPct: {
                                    type: ["number", "null"],
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                      h1bPetitions: {
                        type: ["object", "null"],
                        properties: {
                          count: {
                            type: ["integer", "null"],
                          },
                          workers: {
                            type: ["integer", "null"],
                          },
                          fiscalPeriod: {
                            type: ["string", "null"],
                          },
                        },
                      },
                      eVerify: {
                        type: ["boolean", "null"],
                      },
                      ghostScore: {
                        type: ["object", "null"],
                        properties: {
                          grade: {
                            type: ["string", "null"],
                          },
                          confidence: {
                            type: ["string", "null"],
                          },
                          reasons: {
                            type: "array",
                            items: {
                              type: "object",
                              properties: {
                                code: {
                                  type: "string",
                                },
                                severity: {
                                  type: "string",
                                },
                                params: {
                                  type: ["object", "null"],
                                },
                              },
                            },
                          },
                          source: {
                            type: "string",
                            enum: ["FoundRole"],
                          },
                          basis: {
                            type: "string",
                          },
                          methodologyUrl: {
                            type: "string",
                          },
                        },
                      },
                      visaProvenance: {
                        type: ["object", "null"],
                        properties: {
                          source: {
                            type: "string",
                            enum: ["FoundRole"],
                          },
                          basis: {
                            type: "string",
                          },
                          methodologyUrl: {
                            type: "string",
                          },
                          falseMeans: {
                            type: "string",
                          },
                        },
                      },
                      h1bHistory: {
                        type: "array",
                        items: {
                          type: "object",
                          properties: {
                            fiscalPeriod: {
                              type: "string",
                            },
                            petitions: {
                              type: "integer",
                            },
                            workers: {
                              type: "integer",
                            },
                          },
                        },
                      },
                    },
                  },
                  source: {
                    type: "string",
                    enum: ["external", "foundrole"],
                  },
                  lastSeenAt: {
                    type: ["string", "null"],
                  },
                  comparisonRef: {
                    type: "string",
                  },
                  trackerInput: {
                    type: ["object", "null"],
                    properties: {
                      url: {
                        type: "string",
                      },
                      company_name: {
                        type: "string",
                      },
                      title_name: {
                        type: "string",
                      },
                      location_name: {
                        type: ["string", "null"],
                      },
                      description: {
                        type: "string",
                      },
                      posted_at: {
                        type: ["string", "null"],
                      },
                      salary_min_value: {
                        type: ["number", "null"],
                      },
                      salary_max_value: {
                        type: ["number", "null"],
                      },
                      salary_value: {
                        type: ["number", "null"],
                      },
                      salary_type: {
                        type: ["string", "null"],
                      },
                      salary_currency: {
                        type: ["string", "null"],
                      },
                      employment_type: {
                        type: ["array", "null"],
                        items: {
                          type: "string",
                        },
                      },
                      work_location_type: {
                        type: ["string", "null"],
                      },
                      education_requirements: {
                        type: ["array", "null"],
                        items: {
                          type: "string",
                        },
                      },
                      experience_months: {
                        type: ["integer", "null"],
                      },
                      preferred_experience_months: {
                        type: ["integer", "null"],
                      },
                      client_extraction: {
                        type: "object",
                        properties: {
                          skills: {
                            type: ["array", "null"],
                            maxItems: 50,
                            items: {
                              type: "object",
                              properties: {
                                value: {
                                  type: "string",
                                  minLength: 1,
                                  maxLength: 255,
                                },
                                evidence: {
                                  type: "string",
                                  minLength: 8,
                                  maxLength: 500,
                                },
                                importance: {
                                  type: "string",
                                  enum: ["required", "preferred", "mentioned"],
                                },
                              },
                              required: ["value", "evidence", "importance"],
                              additionalProperties: false,
                            },
                          },
                          tech_stack: {
                            type: ["array", "null"],
                            maxItems: 30,
                            items: {
                              type: "object",
                              properties: {
                                value: {
                                  type: "string",
                                  minLength: 1,
                                  maxLength: 255,
                                },
                                evidence: {
                                  type: "string",
                                  minLength: 8,
                                  maxLength: 500,
                                },
                              },
                              required: ["value", "evidence"],
                              additionalProperties: false,
                            },
                          },
                          benefits: {
                            type: ["array", "null"],
                            maxItems: 30,
                            items: {
                              type: "object",
                              properties: {
                                value: {
                                  type: "string",
                                  minLength: 1,
                                  maxLength: 255,
                                },
                                evidence: {
                                  type: "string",
                                  minLength: 8,
                                  maxLength: 500,
                                },
                              },
                              required: ["value", "evidence"],
                              additionalProperties: false,
                            },
                          },
                          bonuses: {
                            type: ["array", "null"],
                            maxItems: 20,
                            items: {
                              type: "object",
                              properties: {
                                value: {
                                  type: "string",
                                  minLength: 1,
                                  maxLength: 255,
                                },
                                evidence: {
                                  type: "string",
                                  minLength: 8,
                                  maxLength: 500,
                                },
                              },
                              required: ["value", "evidence"],
                              additionalProperties: false,
                            },
                          },
                          seniority: {
                            type: ["object", "null"],
                            properties: {
                              value: {
                                type: "string",
                                minLength: 1,
                                maxLength: 255,
                              },
                              evidence: {
                                type: "string",
                                minLength: 8,
                                maxLength: 500,
                              },
                            },
                            required: ["value", "evidence"],
                            additionalProperties: false,
                          },
                          industry: {
                            type: ["object", "null"],
                            properties: {
                              value: {
                                type: "string",
                                minLength: 1,
                                maxLength: 255,
                              },
                              evidence: {
                                type: "string",
                                minLength: 8,
                                maxLength: 500,
                              },
                            },
                            required: ["value", "evidence"],
                            additionalProperties: false,
                          },
                          management: {
                            type: ["object", "null"],
                            properties: {
                              value: {
                                type: "boolean",
                              },
                              evidence: {
                                type: "string",
                                minLength: 8,
                                maxLength: 500,
                              },
                            },
                            required: ["value", "evidence"],
                            additionalProperties: false,
                          },
                          security_clearance: {
                            type: ["object", "null"],
                            properties: {
                              value: {
                                type: "boolean",
                              },
                              evidence: {
                                type: "string",
                                minLength: 8,
                                maxLength: 500,
                              },
                            },
                            required: ["value", "evidence"],
                            additionalProperties: false,
                          },
                          visa_sponsorship: {
                            type: ["object", "null"],
                            properties: {
                              value: {
                                type: "string",
                                enum: ["offered", "not_offered", "conditional"],
                              },
                              evidence: {
                                type: "string",
                                minLength: 8,
                                maxLength: 500,
                              },
                            },
                            required: ["value", "evidence"],
                            additionalProperties: false,
                          },
                          remote_scope: {
                            type: ["object", "null"],
                            properties: {
                              value: {
                                type: "string",
                                minLength: 1,
                                maxLength: 255,
                              },
                              evidence: {
                                type: "string",
                                minLength: 8,
                                maxLength: 500,
                              },
                            },
                            required: ["value", "evidence"],
                            additionalProperties: false,
                          },
                        },
                      },
                    },
                  },
                  trackedJob: {
                    type: ["object", "null"],
                  },
                },
                required: ["id", "source", "comparisonRef"],
              },
            },
            statusOrder: {
              type: "array",
              items: {
                type: "string",
              },
            },
            trackerWebUrl: {
              type: "string",
            },
            studioUrl: {
              type: ["string", "null"],
            },
          },
          required: ["mode", "jobs", "statusOrder", "trackerWebUrl"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: false,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "job_application_preview",
        title: "Preview help with a job application",
        description:
          "Previews how a selected saved resume relates to a specific job. Tailoring identifies a requirement and\nsuggests how to make existing evidence clearer. Fit compares the person's available evidence with this vacancy.\nWith no saved resume, fit checks saved profile skills and can offer a way to add evidence.\nA profile skill is self-reported. An evidence gap means the saved material does not show that requirement.\nAfter the person adds evidence, a fit preview for the same jobId compares it with the original vacancy.\nCover letter offers a starting point grounded in an actual experience and the posting. The preview is read-only.\nresume_id selects an owned resume version. Without it the tool uses the primary or only resume, or returns choices.\nThe result can include an exact website continuation and whether opening it saves the job in the tracker.\nResume parsing is a separate resume_check workflow.\nThis tool reads the saved profile and resume after the user has allowed this app to do so. Without that permission the answer carries a link to a FoundRole page where the user allows it with one press; the app stays connected and needs no new sign-in.\n",
        inputSchema: {
          type: "object",
          properties: {
            job_id: {
              type: "string",
              minLength: 1,
              description: "Exact job ID from jobs_search",
            },
            workflow: {
              type: "string",
              enum: ["tailoring", "fit", "cover_letter"],
              description:
                "What to preview: a tailoring change, the evidence of fit, or a cover letter starting point",
            },
            resume_id: {
              type: "string",
              format: "uuid",
              description:
                "FoundRole ID of one saved resume or resume version; the primary or only resume when omitted",
            },
          },
          required: ["job_id", "workflow"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            status: {
              type: "string",
              enum: [
                "ready",
                "no_evidence",
                "no_requirements",
                "needs_profile_evidence",
                "missing",
                "processing",
                "unavailable",
                "choose_version",
                "restart",
              ],
            },
            workflow: {
              type: "string",
              enum: ["tailoring", "fit", "cover_letter"],
            },
            jobId: {
              type: "string",
            },
            profileSkill: {
              type: "string",
            },
            profileSkillsUrl: {
              type: "string",
            },
            profileSkillsLabel: {
              type: "string",
            },
            requirement: {
              type: ["string", "null"],
            },
            resumeEvidence: {
              type: ["string", "null"],
            },
            evidenceGap: {
              type: ["string", "null"],
            },
            guidance: {
              type: "string",
            },
            continueLabel: {
              type: "string",
            },
            continueUrl: {
              type: "string",
            },
            savesJobOnOpen: {
              type: "boolean",
            },
            contextUrl: {
              type: "string",
            },
            resume: {
              type: "object",
            },
            versions: {
              type: "array",
              items: {
                type: "object",
              },
            },
            moreVersions: {
              type: "boolean",
            },
          },
          required: ["status"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        },
      },
      {
        name: "resume_check",
        title: "Check how hiring software reads a resume",
        description:
          "Checks resume text for machine-readable sections, recognized skills, contact channels, a headline,\nand experience date ranges using FoundRole's deterministic parser.\n\nresume_text checks plain text supplied in the conversation. resume_id selects an upload or editable version\nowned by the authenticated user, when its FoundRole ID is known. An explicit check accepts one of these\ninputs. With neither input the tool reads the primary upload. A version check reads its current plain-text rendering.\nIt returns a readability band (strong, good, partial) and the single biggest loss. Depending on the\naccount it also returns additional findings and the parsed facts (headline, years of experience,\nsections, contact channels, recognized skill count). Each finding includes a suggested fix.\nA completed check can offer an optional step to take the resume into Resume Studio. A checked saved upload can include parserReportUrl for the same upload in Resume Studio. This is FoundRole's text-readability assessment,\nnot a test against a named ATS, a hiring prediction, or a file-layout check. Pasted text does not\npreserve the original PDF or DOCX layout.\n\nThe tool does not upload a file, create a saved resume or report, change the user's profile, submit an\napplication, or fetch URLs found in the text. It may return a FoundRole website link; opening that link\nand uploading or editing a resume are separate user actions. Operational request records and diagnostics\nmay retain tool inputs; this tool does not promise that submitted text is never stored.\n",
        inputSchema: {
          type: "object",
          properties: {
            resume_text: {
              type: "string",
              description:
                "Plain text of the resume to check, when it is available in the conversation. Without it and without resume_id the primary resume of the FoundRole account is checked. Minimum 200 characters.",
            },
            resume_id: {
              type: "string",
              format: "uuid",
              minLength: 36,
              maxLength: 36,
              description:
                "FoundRole ID of the owned upload or editable version to check instead of pasted text.",
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
          not: {
            required: ["resume_text", "resume_id"],
          },
        },
        outputSchema: {
          type: "object",
          properties: {
            mode: {
              type: "string",
            },
            band: {
              type: ["string", "null"],
            },
            findings: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  code: {
                    type: "string",
                  },
                  detail: {
                    type: "string",
                  },
                  fix: {
                    type: "string",
                  },
                },
              },
            },
            parsedAs: {
              type: ["object", "null"],
              properties: {
                headline: {
                  type: ["string", "null"],
                },
                headlineFound: {
                  type: "boolean",
                },
                yearsOfExperience: {
                  type: ["integer", "null"],
                },
                skillsCount: {
                  type: "integer",
                },
                sectionsFound: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                },
                emailFound: {
                  type: "boolean",
                },
                phoneFound: {
                  type: "boolean",
                },
                linkedinFound: {
                  type: "boolean",
                },
              },
            },
            studioReportUrl: {
              type: ["string", "null"],
            },
            parserReportUrl: {
              type: ["string", "null"],
            },
            profileSetupUrl: {
              type: ["string", "null"],
            },
            resultBatchId: {
              type: "string",
            },
            studioContinuation: {
              type: ["object", "null"],
              properties: {
                kind: {
                  type: "string",
                  enum: ["upload", "import", "edit"],
                },
                url: {
                  type: "string",
                },
              },
              required: ["kind", "url"],
              additionalProperties: false,
            },
          },
          required: ["mode"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "resumes_upload",
        title: "Upload a resume file",
        description:
          "Saves a resume file from the conversation to the user's FoundRole account as an uploaded resume, the same as uploading\nit on the website. The file travels from the user's device to FoundRole directly; its bytes do not pass through the conversation.\n\nAccepts PDF, DOCX, plain text, JPEG and PNG files up to 10 MB. The type is detected from the file's bytes; legacy .doc and\nApple Pages files are not accepted. The website's daily limit on new uploaded resumes applies, and uploading the same file\nagain returns the resume already saved.\n\nThe first uploaded resume on the account fills the profile's experience, education, skills and role, and replaces an\nimported LinkedIn profile. A later one is saved beside it and leaves the profile as it is; the user can use it for the\nprofile from its page in FoundRole Studio.\n\nReturns the resume ID, its reading status and a link to the resume in FoundRole Studio. FoundRole starts reading the resume's\nstructure after the upload. The tool does not check, tailor or send the resume to an employer.\n",
        inputSchema: {
          type: "object",
          properties: {
            file: {
              type: "object",
              description:
                "A PDF, DOCX, plain text, JPEG or PNG resume of up to 10 MB.",
              "x-mcp-file": {
                accept: [
                  "application/pdf",
                  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                  "text/plain",
                  "image/jpeg",
                  "image/png",
                ],
                maxSize: 10485760,
              },
              properties: {
                id: {
                  type: "string",
                  minLength: 1,
                  maxLength: 128,
                },
                name: {
                  type: "string",
                },
                mimeType: {
                  type: "string",
                },
                size: {
                  type: "integer",
                  minimum: 0,
                },
                digest: {
                  type: "object",
                  properties: {
                    algorithm: {
                      const: "sha-256",
                    },
                    value: {
                      type: "string",
                    },
                  },
                  required: ["algorithm", "value"],
                },
              },
              required: ["id", "mimeType", "size", "digest"],
            },
          },
          required: ["file"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: true,
          idempotentHint: true,
          openWorldHint: false,
        },
      },
      {
        name: "resume_text_save",
        title: "Save resume text to my account",
        description:
          "Saves resume text from the conversation to the user's FoundRole account as an uploaded resume, for a user who asks to save\ntheir resume or to fill their FoundRole profile from it. It is the text counterpart of resumes_upload, which\nsaves an attached file.\n\nFoundRole reads the text the same way as an uploaded file. The website's daily limit on new uploaded resumes applies, and\nsaving the same text again returns the resume already saved.\n\nThe first uploaded resume on the account fills the profile's experience, education, skills and role, and replaces an\nimported LinkedIn profile. A later one is saved beside it and leaves the profile as it is; the user can use it for the\nprofile from its page in FoundRole Studio.\n\nReturns the resume ID, its reading status and a link to the resume in FoundRole Studio. The tool does not check, tailor\nor send the resume to an employer.\n",
        inputSchema: {
          type: "object",
          properties: {
            resume_text: {
              type: "string",
              minLength: 200,
              maxLength: 50000,
              description:
                "The full plain text of the resume in the person's own words, with its headings, employers, dates and skills.",
            },
          },
          required: ["resume_text"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: true,
          idempotentHint: true,
          openWorldHint: false,
        },
      },
      {
        name: "profile_background_save",
        title: "Save my work background to my profile",
        description:
          "Saves what the user told about their work to their FoundRole profile: skills, jobs, education, certificates and licences,\ntotal years of experience and level. It serves a user without a resume at hand, who describes their work in the conversation\nand confirms the list of facts taken from it. One call carries the whole list. A resume saved with\nresumes_upload or resume_text_save fills the same parts from its own text.\n\nEach value is something the user said or confirmed. A skill taken from a job posting, a search query or a job title, without the\nuser saying they have it, is not the user's skill, and an employer, date or degree the user did not name is left out.\n\nA job, school or certificate already on the profile is updated with the newly named details, and years and level replace the\nearlier values. Everything else on the profile stays.\n\nsavedSkills are the skills FoundRole recognizes and compares with jobs. ownSkills are saved in the user's words and are not\ncompared with jobs. A profile is ready for comparing jobs with 5 recognized skills and a target role:\nskillsNeeded is how many are still missing, and roleNeeded says whether the role is, which profile_role_set saves.\nyearsNeeded says that the profile has no years of experience yet.\n",
        inputSchema: {
          type: "object",
          properties: {
            skills: {
              type: "array",
              maxItems: 30,
              items: {
                type: "string",
                minLength: 1,
                maxLength: 80,
              },
              description:
                "Skills the user named or confirmed as their own, one name per item, such as Python or Payroll. A product is recognized by its full name: Microsoft Excel, React.js or Epic EHR, not Excel, React or Epic. Spoken languages belong here too, by name alone, such as Spanish. Up to 30 in one call.",
            },
            jobs: {
              type: "array",
              maxItems: 15,
              items: {
                type: "object",
                additionalProperties: false,
                required: ["title", "employer"],
                properties: {
                  title: {
                    type: "string",
                    minLength: 1,
                    maxLength: 200,
                    description: "The job title the user held",
                  },
                  employer: {
                    type: "string",
                    minLength: 1,
                    maxLength: 200,
                    description:
                      "The employer the user named, or Self-employed for their own business",
                  },
                  started: {
                    type: "string",
                    pattern: "^(19|20)[0-9]{2}(-(0[1-9]|1[0-2]))?$",
                    description:
                      "When the job started, as YYYY or YYYY-MM, exactly as precise as the user said",
                  },
                  ended: {
                    type: "string",
                    pattern: "^(19|20)[0-9]{2}(-(0[1-9]|1[0-2]))?$",
                    description:
                      "When the job ended, as YYYY or YYYY-MM, exactly as precise as the user said",
                  },
                  current: {
                    type: "boolean",
                    description: "Whether the user still works there",
                  },
                },
              },
              description:
                "Up to 15 jobs the user held, the most recent first. A job without a named employer is not saved as a job; its skills and years still can be.",
            },
            education: {
              type: "array",
              maxItems: 5,
              items: {
                type: "object",
                additionalProperties: false,
                required: ["school"],
                properties: {
                  school: {
                    type: "string",
                    minLength: 1,
                    maxLength: 200,
                    description:
                      "The school, college or university the user named",
                  },
                  degree: {
                    type: "string",
                    minLength: 1,
                    maxLength: 200,
                    description:
                      "The degree or diploma the user named, such as Bachelor of Science. Left out when they named only the school",
                  },
                  field: {
                    type: "string",
                    minLength: 1,
                    maxLength: 200,
                    description: "The field of study",
                  },
                  graduation_year: {
                    type: "integer",
                    minimum: 1950,
                    description: "The year of graduation, past or expected",
                  },
                },
              },
              description: "Where the user studied, up to 5 places",
            },
            certifications: {
              type: "array",
              maxItems: 15,
              items: {
                type: "object",
                additionalProperties: false,
                required: ["name"],
                properties: {
                  name: {
                    type: "string",
                    minLength: 1,
                    maxLength: 200,
                    description:
                      "The certificate or licence, such as Registered Nurse licence or CDL Class A",
                  },
                  issuer: {
                    type: "string",
                    minLength: 1,
                    maxLength: 200,
                    description: "Who issued it",
                  },
                  year: {
                    type: "integer",
                    minimum: 1950,
                    description: "The year it was issued",
                  },
                },
              },
              description:
                "Up to 15 certificates and professional licences the user holds",
            },
            total_years_experience: {
              type: "integer",
              minimum: 0,
              maximum: 60,
              description:
                "Whole years of paid work in total, as the user said or confirmed",
            },
            level: {
              type: "string",
              enum: [
                "intern",
                "junior",
                "mid",
                "senior",
                "staff",
                "principal",
                "team_lead",
                "manager",
                "senior_manager",
                "director",
                "vp",
                "c_level",
              ],
              description:
                "The level of the user's current or last job, as the user said or confirmed",
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
          minProperties: 1,
        },
        outputSchema: {
          type: "object",
          properties: {
            savedSkills: {
              type: "array",
              items: {
                type: "string",
              },
            },
            ownSkills: {
              type: "array",
              items: {
                type: "string",
              },
            },
            savedJobs: {
              type: "array",
              items: {
                type: "string",
              },
            },
            savedEducation: {
              type: "array",
              items: {
                type: "string",
              },
            },
            savedCertifications: {
              type: "array",
              items: {
                type: "string",
              },
            },
            savedYears: {
              type: ["integer", "null"],
            },
            savedLevel: {
              type: ["string", "null"],
            },
            notSaved: {
              type: "array",
              items: {
                type: "string",
              },
            },
            profileReady: {
              type: "boolean",
            },
            skillsNeeded: {
              type: "integer",
              minimum: 0,
            },
            roleNeeded: {
              type: "boolean",
            },
            yearsNeeded: {
              type: "boolean",
            },
          },
          required: [
            "savedSkills",
            "ownSkills",
            "savedJobs",
            "savedEducation",
            "savedCertifications",
            "savedYears",
            "savedLevel",
            "notSaved",
            "profileReady",
            "skillsNeeded",
            "roleNeeded",
            "yearsNeeded",
          ],
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: true,
          idempotentHint: true,
          openWorldHint: false,
        },
      },
      {
        name: "profile_conditions_save",
        title: "Save my work conditions to my profile",
        description:
          "Saves the conditions the user named for their next job to their FoundRole profile: the work arrangement, the right to work in\nthe US or the UK, whether they need an employer's sponsorship, and the employers they do not want to see. A new answer\nreplaces the earlier one, and conditions that are not passed stay as they are.\n\nJob matches take the saved conditions into account. A filter named for one search is a search criterion and is saved only\nwhen the user confirms it for their profile. A nationality or a place of residence alone does not state the right to work.\n\njobs_search leaves out the jobs of the employers on the list in every search that names no employer. The list does\nnot apply to searches typed on the FoundRole website or to emails with recommended jobs.\n",
        inputSchema: {
          type: "object",
          properties: {
            work_arrangement: {
              type: "string",
              enum: ["remote", "hybrid", "onsite", "flexible"],
              description:
                "Where the user wants to work. remote means only remote jobs suit them, and flexible means any arrangement does.",
            },
            work_authorized_us: {
              type: "boolean",
              description:
                "Whether the user has the right to work in the United States",
            },
            work_authorized_uk: {
              type: "boolean",
              description:
                "Whether the user has the right to work in the United Kingdom",
            },
            sponsorship_required: {
              type: "boolean",
              description:
                "Whether the user needs an employer to sponsor a work permit, now or later. The right to work today does not answer it.",
            },
            exclude_employers: {
              type: "array",
              minItems: 1,
              maxItems: 20,
              items: {
                type: "string",
                minLength: 1,
                maxLength: 200,
              },
              description:
                "Employers whose jobs the user does not want to see in any search: official names, website domains or exact lookupValues from company_lookup. They join the list kept on the account, which holds up to 20 employers.",
            },
            stop_excluding_employers: {
              type: "array",
              minItems: 1,
              maxItems: 20,
              items: {
                type: "string",
                minLength: 1,
                maxLength: 200,
              },
              description:
                "Up to 20 employers to take off that list, by the name or value they were saved with",
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
          minProperties: 1,
        },
        outputSchema: {
          type: "object",
          properties: {
            saved: {
              type: "object",
            },
            excludedEmployers: {
              type: "array",
              items: {
                type: "string",
              },
            },
            unknownEmployers: {
              type: "array",
              items: {
                type: "string",
              },
              description:
                "Names no FoundRole employer matched; a search may still show their jobs",
            },
            notAddedEmployers: {
              type: "array",
              items: {
                type: "string",
              },
              description: "Employers that did not fit in the list",
            },
          },
          required: ["saved"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: true,
          idempotentHint: true,
          openWorldHint: false,
        },
      },
      {
        name: "knowledge_search",
        title: "Search career guides",
        description:
          "Searches FoundRole's published career-guidance blog articles by semantic similarity and returns the most\nrelevant sources for a job-search question. Each article carries a title, url, summary, a content excerpt,\npublication date, and tags — enough material to answer the question and link the source.\n\nThe optional company facet adds FoundRole's employer profile pages matching that company name. It\ndescribes what the user is asking about — a company mentioned only in passing does not need it.\n\nEvery response to a question also carries methodology: FoundRole's own explanation of how its pay\nestimates, real-or-ghost grades, remote checks and visa sponsorship records are computed, with the url\nof the page that publishes it. It answers where a FoundRole figure comes from.\n\nReturns empty groups when nothing is relevant rather than padding with off-topic content. Results are the\nclosest matches to the given question, not an index of the site's full coverage; questions about overall\ntopic coverage are answered by knowledge_topics, which lists the blog's categories and tags with article\ncounts. It does not search job listings and reports no open-job counts — jobs_search covers live roles,\nincluding questions about openings for a particular job title.\n",
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description:
                "The career, job-search, or FoundRole product question to answer",
            },
            company: {
              type: "string",
              description:
                "A company name, when the question is about that employer — returns FoundRole company profile pages",
            },
            limit: {
              type: "integer",
              minimum: 1,
              maximum: 8,
              description: "Maximum articles to return (default 5)",
            },
          },
          required: ["query"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            articles: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  title: {
                    type: ["string", "null"],
                  },
                  url: {
                    type: "string",
                  },
                  summary: {
                    type: ["string", "null"],
                  },
                  excerpt: {
                    type: ["string", "null"],
                  },
                  publishedAt: {
                    type: ["string", "null"],
                  },
                  tags: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                },
              },
            },
            companyPages: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: {
                    type: "string",
                  },
                  url: {
                    type: "string",
                  },
                  industry: {
                    type: ["string", "null"],
                  },
                  headquarters: {
                    type: ["string", "null"],
                  },
                },
              },
            },
            methodology: {
              type: ["object", "null"],
              properties: {
                title: {
                  type: "string",
                },
                url: {
                  type: "string",
                },
                summary: {
                  type: "string",
                },
              },
            },
            totalCount: {
              type: "integer",
            },
            profileSetupUrl: {
              type: ["string", "null"],
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "knowledge_topics",
        title: "List career guide topics",
        description:
          "Lists what FoundRole's published career-guidance blog covers: every category and the most-used tags,\neach with its published-article count and url, plus the total number of published articles. This is the\nfactual source for questions about the blog's topics or overall coverage. It takes no parameters and\nreflects the live published corpus. It does not retrieve articles for a specific question;\nknowledge_search does that.\n",
        inputSchema: {
          type: "object",
          properties: {},
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            totalArticles: {
              type: "integer",
            },
            categories: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: {
                    type: "string",
                  },
                  url: {
                    type: ["string", "null"],
                  },
                  articleCount: {
                    type: "integer",
                  },
                },
              },
            },
            tags: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: {
                    type: "string",
                  },
                  url: {
                    type: ["string", "null"],
                  },
                  articleCount: {
                    type: "integer",
                  },
                },
              },
            },
          },
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        },
        _meta: {
          securitySchemes: [
            {
              type: "oauth2",
              scopes: ["mcp:tools"],
            },
          ],
        },
      },
      {
        name: "feedback_send",
        title: "Send feedback to FoundRole",
        description:
          "Sends the FoundRole team a message the user asked to send: what they are missing, what does not work, or what they like.\nThe team sees the message with the name, email and activity of the user's FoundRole account. A remark made in passing is\nnot a request to send it. An answer to the message does not come to this conversation.\n",
        inputSchema: {
          type: "object",
          properties: {
            message: {
              type: "string",
              minLength: 1,
              maxLength: 2000,
              description:
                "What the user wants to tell FoundRole, in the user's own words and language",
            },
          },
          required: ["message"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
          additionalProperties: false,
        },
        outputSchema: {
          type: "object",
          properties: {
            sent: {
              type: "boolean",
            },
          },
          required: ["sent"],
          $schema: "https://json-schema.org/draft/2020-12/schema",
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: false,
          openWorldHint: false,
        },
      },
    ],
  },
};
