import { useCallback, useEffect, useState } from 'react';
import { useSystem } from '../context/SystemContext';
import {
  FALLBACK_EXPERIENCE,
  FALLBACK_PROFILE,
  FALLBACK_PROJECTS,
  FALLBACK_SKILLS,
} from '../data/fallback';
import { fetchWithCache } from '../services/api';
import type {
  ApiResult,
  ExperienceItem,
  ProfileData,
  ProjectItem,
  SkillItem,
} from '../types/portfolio';

export function usePortfolioData() {
  const { recordResponse } = useSystem();
  const [profile, setProfile] = useState<ProfileData>(FALLBACK_PROFILE);
  const [skills, setSkills] = useState<SkillItem[]>(FALLBACK_SKILLS);
  const [projects, setProjects] = useState<ProjectItem[]>(FALLBACK_PROJECTS);
  const [experience, setExperience] = useState<ExperienceItem[]>(FALLBACK_EXPERIENCE);
  const [loaded, setLoaded] = useState(false);

  const loadAll = useCallback(async () => {
    const [profileRes, skillsRes, projectsRes, expRes] = await Promise.all([
      fetchWithCache<ProfileData>('/api/profile', FALLBACK_PROFILE),
      fetchWithCache<SkillItem[]>('/api/skills', FALLBACK_SKILLS),
      fetchWithCache<ProjectItem[]>('/api/projects', FALLBACK_PROJECTS),
      fetchWithCache<ExperienceItem[]>('/api/experience', FALLBACK_EXPERIENCE),
    ]);

    setProfile(profileRes.data);
    setSkills(skillsRes.data);
    setProjects(projectsRes.data);
    setExperience(expRes.data);
    setLoaded(true);

    recordResponse({
      statusCode: profileRes.source === 'live' ? profileRes.status : profileRes.status,
      statusText:
        profileRes.source === 'live'
          ? 'OK'
          : profileRes.source === 'cache'
            ? 'CACHE'
            : 'OFFLINE',
      latencyMs: profileRes.latencyMs,
      source: profileRes.source,
      endpoint: '/api/profile',
    });

    return profileRes;
  }, [recordResponse]);

  const sendProfileRequest = useCallback(async (): Promise<ApiResult<ProfileData>> => {
    const result = await fetchWithCache<ProfileData>('/api/profile', FALLBACK_PROFILE);
    setProfile(result.data);
    recordResponse({
      statusCode: result.source === 'fallback' ? 503 : result.status,
      statusText:
        result.source === 'live' ? 'OK' : result.source === 'cache' ? 'CACHE' : 'OFFLINE',
      latencyMs: result.latencyMs,
      source: result.source,
      endpoint: '/api/profile',
    });
    return result;
  }, [recordResponse]);

  const fetchSkillDetail = useCallback(
    async (slug: string): Promise<ApiResult<SkillItem>> => {
      const localMatch = skills.find((item) => item.slug === slug) ?? FALLBACK_SKILLS[0];
      const result = await fetchWithCache<SkillItem>(`/api/skills/${slug}`, localMatch);
      recordResponse({
        statusCode: result.source === 'fallback' ? 503 : result.status,
        statusText:
          result.source === 'live' ? 'OK' : result.source === 'cache' ? 'CACHE' : 'OFFLINE',
        latencyMs: result.latencyMs,
        source: result.source,
        endpoint: `/api/skills/${slug}`,
      });
      return result;
    },
    [skills, recordResponse]
  );

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  return {
    profile,
    skills,
    projects,
    experience,
    loaded,
    sendProfileRequest,
    fetchSkillDetail,
    reload: loadAll,
  };
}
