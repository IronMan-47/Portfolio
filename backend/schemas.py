from typing import Optional
from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: str
    service: str
    version: str


class SkillItemSchema(BaseModel):
    name: str
    tier: str
    usedIn: str
    projectLink: Optional[str] = None


class SkillGroupSchema(BaseModel):
    id: str
    title: str
    shortLabel: str
    proficiencyNote: str
    evidence: str
    skills: list[SkillItemSchema]


class ProjectScreenshotSchema(BaseModel):
    src: str
    alt: str
    caption: str


class ProjectMetricSchema(BaseModel):
    label: str
    value: str


class ImplementedPlannedSchema(BaseModel):
    implemented: list[str]
    planned: list[str]


class ProjectSchema(BaseModel):
    id: str
    title: str
    shortTitle: str
    tagline: str
    category: str
    priority: str
    statusBadge: str
    achievementBadge: Optional[str] = None
    team: Optional[str] = None
    technologies: list[str]
    problem: str
    objective: str
    architecture: list[str]
    implementation: list[str]
    challenges: list[str]
    decisions: list[str]
    results: str
    implementedVsPlanned: Optional[ImplementedPlannedSchema] = None
    repoUrl: Optional[str] = None
    repoNote: Optional[str] = None
    liveUrl: Optional[str] = None
    liveLabel: Optional[str] = None
    visualType: str
    screenshots: Optional[list[ProjectScreenshotSchema]] = None
    metricsHighlights: list[ProjectMetricSchema]


class AchievementSchema(BaseModel):
    id: str
    title: str
    event: str
    year: str
    locationOrOrg: str
    category: str
    highlight: str
    role: str
    accomplishment: str
    whyItMatters: str


class ExplorationTopicSchema(BaseModel):
    title: str
    focus: str
    description: str


class PortfolioResponse(BaseModel):
    profile: dict
    exploring: list[ExplorationTopicSchema]
    skills: list[SkillGroupSchema]
    projects: list[ProjectSchema]
    achievements: list[AchievementSchema]
