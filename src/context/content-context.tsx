'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { supabase, isSupabaseConfigured, isValidUUID, generateUUID, deleteMediaFile } from '@/lib/supabase';
import { toast } from 'sonner';

export type AcademicYear = '2026-27' | '2025-26';

export interface EventItem {
    id: string;
    title: string;
    description: string;
    long_description?: string;
    date: string;
    end_date?: string;
    time?: string;
    location: string;
    image_url?: string;
    type?: string;
    category?: string;
    organizer?: string;
    brochure_url?: string;
    registration_url?: string;
    has_registration: boolean;
    is_past: boolean;
    academicYear?: AcademicYear;
    gallery_images?: string[];
}

export function isEventCompleted(event: EventItem): boolean {
    if (event.is_past) return true;
    if (!event.date) return false;

    try {
        const dateToCheck = event.end_date || event.date;
        const targetDate = new Date(dateToCheck + 'T23:59:59').getTime();
        const now = new Date().getTime();
        return now > targetDate;
    } catch {
        return false;
    }
}

export interface TeamMember {
    id: string;
    name: string;
    role: string;
    category?: string;
    image_url?: string;
    github?: string;
    linkedin?: string;
    instagram?: string;
    email?: string;
    bio?: string;
    graduation_year?: string;
    academicYear?: AcademicYear;
    skills?: string[];
    achievements?: string[];
    display_order?: number;
    created_at?: string;
}

export interface StaffMember {
    id: string;
    name: string;
    designation: string;
    department?: string;
    qualification?: string;
    expertise?: string[];
    email?: string;
    image_url?: string;
    bio?: string;
    display_order?: number;
    created_at?: string;
}

export interface ResourceItem {
    id: string;
    title: string;
    description: string;
    category: string;
    link: string;
    tags?: string[];
    author?: string;
}

export interface ProjectItem {
    id: string;
    title: string;
    category: string;
    abstract: string;
    team: string[];
    advisor: string;
    techStack: string[];
    image: string;
    gallery: string[];
    academicYear?: AcademicYear;
    github?: string;
    demo?: string;
}

export interface NptelItem {
    id: string;
    name: string;
    course: string;
    cert: string;
    score: string;
    year: string;
    academicYear?: AcademicYear;
    isFaculty?: boolean;
}

export interface HighlightItem {
    id: string;
    title: string;
    category: string;
    team: string;
    location: string;
    date: string;
    description: string;
    achievement?: string;
    image: string;
    gallery: string[];
    academicYear?: AcademicYear;
}

export interface FestSubEvent {
    id: string;
    festId: 'vectors' | 'kurukshetra' | 'rhythms';
    title: string;
    organizer: string;
    winner: string;
    runnerUp: string;
    desc: string;
    detailedInfo: string;
    image: string;
    academicYear?: AcademicYear;
    eventGallery: string[];
}

export interface TopperItem {
    id: string;
    semType: 'Odd' | 'Even';
    yearBatch: 'SE' | 'TE' | 'BE';
    rank: string;
    name: string;
    sgpa: string;
}

export interface DomainAwardItem {
    id: string;
    title: string;
    recipient: string;
    domain: string;
}

export interface HomeConfig {
    hero_headline: string;
    hero_subtitle: string;
    announcement_text: string;
    about_text: string;
    stat_members: string;
    stat_events: string;
    stat_workshops: string;
    image_events?: string;
    image_team?: string;
    image_resources?: string;
    image_staff?: string;
}

export interface FestGalleries {
    vectors: string[];
    kurukshetra: string[];
    rhythms: string[];
}

const DEFAULT_FEST_GALLERIES: FestGalleries = {
    vectors: [],
    kurukshetra: [],
    rhythms: []
};

const DEFAULT_HOME_CONFIG: HomeConfig = {
    hero_headline: 'Empowering Tomorrow with AI & Data Science',
    hero_subtitle: 'Department of Artificial Intelligence & Data Science Student Council',
    announcement_text: '🚀 Tech Symposium 2026 Registration Open Now!',
    about_text: 'SHAIDS (Student Association of Artificial Intelligence & Data Science) is dedicated to fostering innovation, technical growth, and collaborative learning across all batches.',
    stat_members: '250+',
    stat_events: '18+',
    stat_workshops: '12+',
    image_events: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80',
    image_team: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80',
    image_resources: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&q=80',
    image_staff: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&q=80'
};

const CACHE_KEY = 'shaids_content_cache_v2';

function patchCacheSnapshot(patch: Record<string, unknown>) {
    if (typeof window === 'undefined') return;
    try {
        const raw = window.localStorage.getItem(CACHE_KEY);
        const current = raw ? JSON.parse(raw) : {};
        window.localStorage.setItem(CACHE_KEY, JSON.stringify({ ...current, ...patch }));
    } catch {
        // LocalStorage quota or restricted
    }
}

async function fetchHomeConfigRow() {
    if (!supabase) return { data: null, error: null };
    const { data, error } = await supabase
        .from('home_config')
        .select('*')
        .order('updated_at', { ascending: false })
        .limit(1);
    return { data: data && data.length > 0 ? data[0] : null, error };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapHomeConfig(r: Record<string, any>): HomeConfig {
    return {
        hero_headline: r.hero_headline || DEFAULT_HOME_CONFIG.hero_headline,
        hero_subtitle: r.hero_subtitle || DEFAULT_HOME_CONFIG.hero_subtitle,
        announcement_text: r.announcement_text || DEFAULT_HOME_CONFIG.announcement_text,
        about_text: r.about_text || DEFAULT_HOME_CONFIG.about_text,
        stat_members: r.stat_members || DEFAULT_HOME_CONFIG.stat_members,
        stat_events: r.stat_events || DEFAULT_HOME_CONFIG.stat_events,
        stat_workshops: r.stat_workshops || DEFAULT_HOME_CONFIG.stat_workshops,
        image_events: r.image_events || '',
        image_team: r.image_team || '',
        image_resources: r.image_resources || '',
        image_staff: r.image_staff || '',
    };
}

// Entity Data Mappers
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapEvent(r: Record<string, any>): EventItem {
    return {
        ...r,
        academicYear: r.academic_year || r.academicYear || '2026-27',
        gallery_images: Array.isArray(r.gallery_images) ? r.gallery_images : []
    } as EventItem;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapTeam(r: Record<string, any>): TeamMember {
    return {
        ...r,
        academicYear: r.academic_year || r.academicYear || '2026-27',
        skills: Array.isArray(r.skills) ? r.skills : [],
        achievements: Array.isArray(r.achievements) ? r.achievements : []
    } as TeamMember;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapStaff(r: Record<string, any>): StaffMember {
    return {
        ...r,
        expertise: Array.isArray(r.expertise) ? r.expertise : []
    } as StaffMember;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapResource(r: Record<string, any>): ResourceItem {
    return {
        ...r,
        tags: Array.isArray(r.tags) ? r.tags : []
    } as ResourceItem;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapProject(r: Record<string, any>): ProjectItem {
    const rawTech = r.tech_stack || r.techStack;
    return {
        ...r,
        academicYear: r.academic_year || r.academicYear || '2026-27',
        team: Array.isArray(r.team) ? r.team : [],
        techStack: Array.isArray(rawTech) ? rawTech : [],
        gallery: Array.isArray(r.gallery) ? r.gallery : []
    } as ProjectItem;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapNptel(r: Record<string, any>): NptelItem {
    return {
        ...r,
        academicYear: r.academic_year || r.academicYear || '2026-27',
        isFaculty: r.is_faculty !== undefined ? r.is_faculty : r.isFaculty
    } as NptelItem;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapHighlight(r: Record<string, any>): HighlightItem {
    return {
        ...r,
        academicYear: r.academic_year || r.academicYear || '2026-27',
        gallery: Array.isArray(r.gallery) ? r.gallery : []
    } as HighlightItem;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapFestSubEvent(r: Record<string, any>): FestSubEvent {
    const rawGallery = r.event_gallery || r.eventGallery;
    return {
        ...r,
        festId: r.fest_id || r.festId,
        runnerUp: r.runner_up || r.runnerUp,
        desc: r.desc_text || r.desc,
        detailedInfo: r.detailed_info || r.detailedInfo,
        academicYear: r.academic_year || r.academicYear || '2026-27',
        eventGallery: Array.isArray(rawGallery) ? rawGallery : []
    } as FestSubEvent;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapTopper(r: Record<string, any>): TopperItem {
    return {
        ...r,
        semType: r.sem_type || r.semType,
        yearBatch: r.year_batch || r.yearBatch
    } as TopperItem;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapDomainAward(r: Record<string, any>): DomainAwardItem {
    return r as DomainAwardItem;
}

type SyncMessage =
    | { type: 'SYNC_REFRESH' }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    | { type: 'PATCH'; table: string; eventType: 'INSERT' | 'UPDATE' | 'DELETE'; item?: any; id?: string }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    | { type: 'SET_STATE'; table: string; data: any };

// Global module-level coordination to prevent concurrent flood and preserve compiler purity
let inFlightRefreshPromise: Promise<void> | null = null;
const singleTableTimers: Record<string, ReturnType<typeof setTimeout>> = {};

interface ContentContextType {
    events: EventItem[];
    team: TeamMember[];
    staff: StaffMember[];
    resources: ResourceItem[];
    projects: ProjectItem[];
    nptel: NptelItem[];
    highlights: HighlightItem[];
    festSubEvents: FestSubEvent[];
    festGalleries: FestGalleries;
    toppers: TopperItem[];
    domainAwards: DomainAwardItem[];
    homeConfig: HomeConfig;
    loading: boolean;
    synced: boolean;
    saveEvent: (event: EventItem) => Promise<boolean>;
    deleteEvent: (id: string) => Promise<boolean>;
    saveTeamMember: (member: TeamMember) => Promise<boolean>;
    deleteTeamMember: (id: string) => Promise<boolean>;
    reorderTeamMembers: (members: TeamMember[]) => Promise<boolean>;
    saveStaffMember: (member: StaffMember) => Promise<boolean>;
    deleteStaffMember: (id: string) => Promise<boolean>;
    reorderStaffMembers: (members: StaffMember[]) => Promise<boolean>;
    saveResource: (resource: ResourceItem) => Promise<boolean>;
    deleteResource: (id: string) => Promise<boolean>;
    saveProject: (project: ProjectItem) => Promise<boolean>;
    deleteProject: (id: string) => Promise<boolean>;
    saveNptel: (nptel: NptelItem) => Promise<boolean>;
    deleteNptel: (id: string) => Promise<boolean>;
    saveHighlight: (highlight: HighlightItem) => Promise<boolean>;
    deleteHighlight: (id: string) => Promise<boolean>;
    saveFestSubEvent: (subEvent: FestSubEvent) => Promise<boolean>;
    deleteFestSubEvent: (id: string) => Promise<boolean>;
    saveFestGallery: (festId: 'vectors' | 'kurukshetra' | 'rhythms', gallery: string[]) => Promise<boolean>;
    saveTopper: (topper: TopperItem) => Promise<boolean>;
    deleteTopper: (id: string) => Promise<boolean>;
    saveDomainAward: (award: DomainAwardItem) => Promise<boolean>;
    deleteDomainAward: (id: string) => Promise<boolean>;
    updateHomeConfig: (config: HomeConfig) => Promise<boolean>;
}

const ContentContext = createContext<ContentContextType | null>(null);

export function ContentProvider({ children }: { children: React.ReactNode }) {
    const [events, setEvents] = useState<EventItem[]>([]);
    const [team, setTeam] = useState<TeamMember[]>([]);
    const [staff, setStaff] = useState<StaffMember[]>([]);
    const [resources, setResources] = useState<ResourceItem[]>([]);
    const [projects, setProjects] = useState<ProjectItem[]>([]);
    const [nptel, setNptel] = useState<NptelItem[]>([]);
    const [highlights, setHighlights] = useState<HighlightItem[]>([]);
    const [festSubEvents, setFestSubEvents] = useState<FestSubEvent[]>([]);
    const [festGalleries, setFestGalleries] = useState<FestGalleries>(DEFAULT_FEST_GALLERIES);
    const [toppers, setToppers] = useState<TopperItem[]>([]);
    const [domainAwards, setDomainAwards] = useState<DomainAwardItem[]>([]);
    const [homeConfig, setHomeConfig] = useState<HomeConfig>(DEFAULT_HOME_CONFIG);
    const [loading, setLoading] = useState(true);
    const [synced, setSynced] = useState(false);

    // Broadcast instant sync signals across all open tabs/windows
    const broadcastSync = useCallback((message: SyncMessage = { type: 'SYNC_REFRESH' }) => {
        if (typeof window === 'undefined') return;
        try {
            if ('BroadcastChannel' in window) {
                const bc = new BroadcastChannel('shaids-live-sync');
                bc.postMessage(message);
                bc.close();
            }
            window.localStorage.setItem('shaids_live_signal', JSON.stringify({ ...message, _ts: Date.now() }));
        } catch {
            // Channel not available in context
        }
    }, []);

    // Instant patch applicator: updates local React state immediately in 0ms
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const applyRealtimePatch = useCallback((table: string, eventType: 'INSERT' | 'UPDATE' | 'DELETE', newRecord?: Record<string, any>, oldRecord?: Record<string, any>) => {
        switch (table) {
            case 'events': {
                if (eventType === 'DELETE') {
                    const targetId = oldRecord?.id || newRecord?.id;
                    if (targetId) setEvents(prev => prev.filter(e => e.id !== targetId));
                } else if (newRecord) {
                    const item = mapEvent(newRecord);
                    setEvents(prev => {
                        const exists = prev.some(e => e.id === item.id);
                        return exists ? prev.map(e => e.id === item.id ? item : e) : [item, ...prev];
                    });
                }
                break;
            }
            case 'team': {
                if (eventType === 'DELETE') {
                    const targetId = oldRecord?.id || newRecord?.id;
                    if (targetId) setTeam(prev => prev.filter(m => m.id !== targetId));
                } else if (newRecord) {
                    const item = mapTeam(newRecord);
                    setTeam(prev => {
                        const filtered = prev.filter(m => m.id !== item.id);
                        const next = [...filtered, item];
                        next.sort((a, b) => (new Date(a.created_at || 0).getTime()) - (new Date(b.created_at || 0).getTime()));
                        return next;
                    });
                }
                break;
            }
            case 'staff': {
                if (eventType === 'DELETE') {
                    const targetId = oldRecord?.id || newRecord?.id;
                    if (targetId) setStaff(prev => prev.filter(s => s.id !== targetId));
                } else if (newRecord) {
                    const item = mapStaff(newRecord);
                    setStaff(prev => {
                        const filtered = prev.filter(s => s.id !== item.id);
                        const next = [...filtered, item];
                        next.sort((a, b) => (new Date(a.created_at || 0).getTime()) - (new Date(b.created_at || 0).getTime()));
                        return next;
                    });
                }
                break;
            }
            case 'resources': {
                if (eventType === 'DELETE') {
                    const targetId = oldRecord?.id || newRecord?.id;
                    if (targetId) setResources(prev => prev.filter(r => r.id !== targetId));
                } else if (newRecord) {
                    const item = mapResource(newRecord);
                    setResources(prev => {
                        const exists = prev.some(r => r.id === item.id);
                        return exists ? prev.map(r => r.id === item.id ? item : r) : [item, ...prev];
                    });
                }
                break;
            }
            case 'projects': {
                if (eventType === 'DELETE') {
                    const targetId = oldRecord?.id || newRecord?.id;
                    if (targetId) setProjects(prev => prev.filter(p => p.id !== targetId));
                } else if (newRecord) {
                    const item = mapProject(newRecord);
                    setProjects(prev => {
                        const exists = prev.some(p => p.id === item.id);
                        return exists ? prev.map(p => p.id === item.id ? item : p) : [item, ...prev];
                    });
                }
                break;
            }
            case 'nptel': {
                if (eventType === 'DELETE') {
                    const targetId = oldRecord?.id || newRecord?.id;
                    if (targetId) setNptel(prev => prev.filter(n => n.id !== targetId));
                } else if (newRecord) {
                    const item = mapNptel(newRecord);
                    setNptel(prev => {
                        const exists = prev.some(n => n.id === item.id);
                        return exists ? prev.map(n => n.id === item.id ? item : n) : [item, ...prev];
                    });
                }
                break;
            }
            case 'highlights': {
                if (eventType === 'DELETE') {
                    const targetId = oldRecord?.id || newRecord?.id;
                    if (targetId) setHighlights(prev => prev.filter(h => h.id !== targetId));
                } else if (newRecord) {
                    const item = mapHighlight(newRecord);
                    setHighlights(prev => {
                        const exists = prev.some(h => h.id === item.id);
                        return exists ? prev.map(h => h.id === item.id ? item : h) : [item, ...prev];
                    });
                }
                break;
            }
            case 'fest_sub_events': {
                if (eventType === 'DELETE') {
                    const targetId = oldRecord?.id || newRecord?.id;
                    if (targetId) setFestSubEvents(prev => prev.filter(f => f.id !== targetId));
                } else if (newRecord) {
                    const item = mapFestSubEvent(newRecord);
                    setFestSubEvents(prev => {
                        const exists = prev.some(f => f.id === item.id);
                        return exists ? prev.map(f => f.id === item.id ? item : f) : [item, ...prev];
                    });
                }
                break;
            }
            case 'fest_galleries': {
                if (eventType !== 'DELETE' && newRecord?.id && Array.isArray(newRecord.gallery)) {
                    const gallery = newRecord.gallery;
                    const id = newRecord.id;
                    setFestGalleries(prev => {
                        const next = { ...prev, [id]: gallery };
                        patchCacheSnapshot({ festGalleries: next });
                        return next;
                    });
                }
                break;
            }
            case 'toppers': {
                if (eventType === 'DELETE') {
                    const targetId = oldRecord?.id || newRecord?.id;
                    if (targetId) setToppers(prev => prev.filter(t => t.id !== targetId));
                } else if (newRecord) {
                    const item = mapTopper(newRecord);
                    setToppers(prev => {
                        const exists = prev.some(t => t.id === item.id);
                        return exists ? prev.map(t => t.id === item.id ? item : t) : [...prev, item];
                    });
                }
                break;
            }
            case 'domain_awards': {
                if (eventType === 'DELETE') {
                    const targetId = oldRecord?.id || newRecord?.id;
                    if (targetId) setDomainAwards(prev => prev.filter(d => d.id !== targetId));
                } else if (newRecord) {
                    const item = mapDomainAward(newRecord);
                    setDomainAwards(prev => {
                        const exists = prev.some(d => d.id === item.id);
                        return exists ? prev.map(d => d.id === item.id ? item : d) : [...prev, item];
                    });
                }
                break;
            }
            case 'home_config': {
                if (eventType !== 'DELETE' && newRecord && (newRecord.id || 'hero_headline' in newRecord)) {
                    const mapped = mapHomeConfig(newRecord);
                    setHomeConfig(mapped);
                    patchCacheSnapshot({ homeConfig: mapped });
                }
                break;
            }
        }
    }, []);

    // Full collection setter for batch updates like reordering or full config save
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const applySetState = useCallback((table: string, data: any) => {
        switch (table) {
            case 'team':
                if (Array.isArray(data)) {
                    setTeam(data);
                    patchCacheSnapshot({ team: data });
                }
                break;
            case 'staff':
                if (Array.isArray(data)) {
                    setStaff(data);
                    patchCacheSnapshot({ staff: data });
                }
                break;
            case 'home_config':
                if (data) {
                    const mapped = mapHomeConfig(data);
                    setHomeConfig(mapped);
                    patchCacheSnapshot({ homeConfig: mapped });
                }
                break;
            case 'fest_galleries':
                if (data) {
                    setFestGalleries(prev => {
                        const next = { ...prev, ...data };
                        patchCacheSnapshot({ festGalleries: next });
                        return next;
                    });
                }
                break;
        }
    }, []);

    // Targeted single-table revalidation: only queries 1 table instead of 12!
    const refreshSingleTable = useCallback(async (tableName: string) => {
        if (!isSupabaseConfigured || !supabase) return;
        try {
            switch (tableName) {
                case 'events': {
                    const { data, error } = await supabase.from('events').select('*').order('created_at', { ascending: false });
                    if (error) { console.warn('Events refresh error:', error.message); break; }
                    if (data) {
                        const mapped = data.map(mapEvent);
                        setEvents(mapped);
                        patchCacheSnapshot({ events: mapped });
                    }
                    break;
                }
                case 'team': {
                    const { data, error } = await supabase.from('team').select('*').order('created_at', { ascending: true });
                    if (error) { console.warn('Team refresh error:', error.message); break; }
                    if (data) {
                        const mapped = data.map(mapTeam);
                        mapped.sort((a, b) => (new Date(a.created_at || 0).getTime()) - (new Date(b.created_at || 0).getTime()));
                        setTeam(mapped);
                        patchCacheSnapshot({ team: mapped });
                    }
                    break;
                }
                case 'staff': {
                    const { data, error } = await supabase.from('staff').select('*').order('created_at', { ascending: true });
                    if (error) { console.warn('Staff refresh error:', error.message); break; }
                    if (data) {
                        const mapped = data.map(mapStaff);
                        mapped.sort((a, b) => (new Date(a.created_at || 0).getTime()) - (new Date(b.created_at || 0).getTime()));
                        setStaff(mapped);
                        patchCacheSnapshot({ staff: mapped });
                    }
                    break;
                }
                case 'resources': {
                    const { data, error } = await supabase.from('resources').select('*').order('created_at', { ascending: false });
                    if (error) { console.warn('Resources refresh error:', error.message); break; }
                    if (data) {
                        const mapped = data.map(mapResource);
                        setResources(mapped);
                        patchCacheSnapshot({ resources: mapped });
                    }
                    break;
                }
                case 'projects': {
                    const { data, error } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
                    if (error) { console.warn('Projects refresh error:', error.message); break; }
                    if (data) {
                        const mapped = data.map(mapProject);
                        setProjects(mapped);
                        patchCacheSnapshot({ projects: mapped });
                    }
                    break;
                }
                case 'nptel': {
                    const { data, error } = await supabase.from('nptel').select('*').order('created_at', { ascending: false });
                    if (error) { console.warn('NPTEL refresh error:', error.message); break; }
                    if (data) {
                        const mapped = data.map(mapNptel);
                        setNptel(mapped);
                        patchCacheSnapshot({ nptel: mapped });
                    }
                    break;
                }
                case 'highlights': {
                    const { data, error } = await supabase.from('highlights').select('*').order('created_at', { ascending: false });
                    if (error) { console.warn('Highlights refresh error:', error.message); break; }
                    if (data) {
                        const mapped = data.map(mapHighlight);
                        setHighlights(mapped);
                        patchCacheSnapshot({ highlights: mapped });
                    }
                    break;
                }
                case 'fest_sub_events': {
                    const { data, error } = await supabase.from('fest_sub_events').select('*').order('created_at', { ascending: false });
                    if (error) { console.warn('Fest sub-events refresh error:', error.message); break; }
                    if (data) {
                        const mapped = data.map(mapFestSubEvent);
                        setFestSubEvents(mapped);
                        patchCacheSnapshot({ festSubEvents: mapped });
                    }
                    break;
                }
                case 'fest_galleries': {
                    const { data, error } = await supabase.from('fest_galleries').select('*');
                    if (error) { console.warn('Fest galleries refresh error:', error.message); break; }
                    if (data) {
                        const map: Record<string, string[]> = {};
                        data.forEach((row: { id: string; gallery: string[] }) => {
                            map[row.id] = Array.isArray(row.gallery) ? row.gallery : [];
                        });
                        setFestGalleries(prev => {
                            const next = { ...prev, ...map };
                            patchCacheSnapshot({ festGalleries: next });
                            return next;
                        });
                    }
                    break;
                }
                case 'toppers': {
                    const { data, error } = await supabase.from('toppers').select('*').order('created_at', { ascending: true });
                    if (error) { console.warn('Toppers refresh error:', error.message); break; }
                    if (data) {
                        const mapped = data.map(mapTopper);
                        setToppers(mapped);
                        patchCacheSnapshot({ toppers: mapped });
                    }
                    break;
                }
                case 'domain_awards': {
                    const { data, error } = await supabase.from('domain_awards').select('*').order('created_at', { ascending: true });
                    if (error) { console.warn('Domain awards refresh error:', error.message); break; }
                    if (data) {
                        const mapped = data.map(mapDomainAward);
                        setDomainAwards(mapped);
                        patchCacheSnapshot({ domainAwards: mapped });
                    }
                    break;
                }
                case 'home_config': {
                    const { data, error } = await fetchHomeConfigRow();
                    if (error) { console.warn('Home config refresh error:', error.message); break; }
                    if (data) {
                        const mapped = mapHomeConfig(data);
                        setHomeConfig(mapped);
                        patchCacheSnapshot({ homeConfig: mapped });
                    }
                    break;
                }
            }
        } catch (err) {
            console.warn(`Error refreshing single table [${tableName}]:`, err);
        }
    }, []);

    // Debounced single-table revalidation scheduler (prevents query flood)
    const scheduleSingleTableRefresh = useCallback((tableName: string) => {
        if (singleTableTimers[tableName]) {
            clearTimeout(singleTableTimers[tableName]);
        }
        singleTableTimers[tableName] = setTimeout(() => {
            refreshSingleTable(tableName);
            delete singleTableTimers[tableName];
        }, 150);
    }, [refreshSingleTable]);

    // Full database sync with request deduplication
    const refreshContent = useCallback(async () => {
        if (!isSupabaseConfigured || !supabase) return;
        if (inFlightRefreshPromise) return inFlightRefreshPromise;

        inFlightRefreshPromise = (async () => {
            try {
                const [evRes, tmRes, stRes, rsRes, prRes, npRes, hlRes, fsRes, fgRes, tpRes, daRes, hcRes] = await Promise.all([
                    supabase.from('events').select('*').order('created_at', { ascending: false }),
                    supabase.from('team').select('*').order('created_at', { ascending: true }),
                    supabase.from('staff').select('*').order('created_at', { ascending: true }),
                    supabase.from('resources').select('*').order('created_at', { ascending: false }),
                    supabase.from('projects').select('*').order('created_at', { ascending: false }),
                    supabase.from('nptel').select('*').order('created_at', { ascending: false }),
                    supabase.from('highlights').select('*').order('created_at', { ascending: false }),
                    supabase.from('fest_sub_events').select('*').order('created_at', { ascending: false }),
                    supabase.from('fest_galleries').select('*'),
                    supabase.from('toppers').select('*').order('created_at', { ascending: true }),
                    supabase.from('domain_awards').select('*').order('created_at', { ascending: true }),
                    fetchHomeConfigRow()
                ]);

                const cachePatch: Record<string, unknown> = {};

                if (evRes.error) console.warn('Supabase events query error:', evRes.error.message);
                else if (evRes.data) {
                    const mapped = evRes.data.map(mapEvent);
                    setEvents(mapped);
                    cachePatch.events = mapped;
                }

                if (tmRes.error) console.warn('Supabase team query error:', tmRes.error.message);
                else if (tmRes.data) {
                    const mapped = tmRes.data.map(mapTeam);
                    mapped.sort((a, b) => (new Date(a.created_at || 0).getTime()) - (new Date(b.created_at || 0).getTime()));
                    setTeam(mapped);
                    cachePatch.team = mapped;
                }

                if (stRes.error) console.warn('Supabase staff query error:', stRes.error.message);
                else if (stRes.data) {
                    const mapped = stRes.data.map(mapStaff);
                    mapped.sort((a, b) => (new Date(a.created_at || 0).getTime()) - (new Date(b.created_at || 0).getTime()));
                    setStaff(mapped);
                    cachePatch.staff = mapped;
                }

                if (rsRes.error) console.warn('Supabase resources query error:', rsRes.error.message);
                else if (rsRes.data) {
                    const mapped = rsRes.data.map(mapResource);
                    setResources(mapped);
                    cachePatch.resources = mapped;
                }

                if (prRes.error) console.warn('Supabase projects query error:', prRes.error.message);
                else if (prRes.data) {
                    const mapped = prRes.data.map(mapProject);
                    setProjects(mapped);
                    cachePatch.projects = mapped;
                }

                if (npRes.error) console.warn('Supabase nptel query error:', npRes.error.message);
                else if (npRes.data) {
                    const mapped = npRes.data.map(mapNptel);
                    setNptel(mapped);
                    cachePatch.nptel = mapped;
                }

                if (hlRes.error) console.warn('Supabase highlights query error:', hlRes.error.message);
                else if (hlRes.data) {
                    const mapped = hlRes.data.map(mapHighlight);
                    setHighlights(mapped);
                    cachePatch.highlights = mapped;
                }

                if (fsRes.error) console.warn('Supabase fest_sub_events query error:', fsRes.error.message);
                else if (fsRes.data) {
                    const mapped = fsRes.data.map(mapFestSubEvent);
                    setFestSubEvents(mapped);
                    cachePatch.festSubEvents = mapped;
                }

                if (fgRes.error) console.warn('Supabase fest_galleries query error:', fgRes.error.message);
                else if (fgRes.data) {
                    const map: Record<string, string[]> = {};
                    fgRes.data.forEach((row: { id: string; gallery: string[] }) => {
                        map[row.id] = Array.isArray(row.gallery) ? row.gallery : [];
                    });
                    const merged = { ...DEFAULT_FEST_GALLERIES, ...map };
                    setFestGalleries(merged);
                    cachePatch.festGalleries = merged;
                }

                if (tpRes.error) console.warn('Supabase toppers query error:', tpRes.error.message);
                else if (tpRes.data) {
                    const mapped = tpRes.data.map(mapTopper);
                    setToppers(mapped);
                    cachePatch.toppers = mapped;
                }

                if (daRes.error) console.warn('Supabase domain_awards query error:', daRes.error.message);
                else if (daRes.data) {
                    const mapped = daRes.data.map(mapDomainAward);
                    setDomainAwards(mapped);
                    cachePatch.domainAwards = mapped;
                }

                if (hcRes.error) console.warn('Supabase home_config query error:', hcRes.error.message);
                else if (hcRes.data) {
                    const mapped = mapHomeConfig(hcRes.data);
                    setHomeConfig(mapped);
                    cachePatch.homeConfig = mapped;
                }

                // Persist fresh cache for 0ms initial load on subsequent sessions
                if (Object.keys(cachePatch).length > 0) {
                    patchCacheSnapshot(cachePatch);
                }
            } catch (err: unknown) {
                console.warn('Supabase Live Refresh unreachable or offline. Operating in local storage mode:', err);
            } finally {
                inFlightRefreshPromise = null;
            }
        })();

        return inFlightRefreshPromise;
    }, []);

    // Setup Realtime WebSocket Stream, Cross-Tab Broadcast, and Instant Hydration
    useEffect(() => {
        let isMounted = true;

        // Async initializer: reads local cache and fetches live Supabase data
        const init = async () => {
            if (typeof window !== 'undefined') {
                try {
                    const raw = window.localStorage.getItem(CACHE_KEY);
                    if (raw && isMounted) {
                        const cached = JSON.parse(raw);
                        if (Array.isArray(cached.events)) setEvents(cached.events);
                        if (Array.isArray(cached.team)) setTeam(cached.team);
                        if (Array.isArray(cached.staff)) setStaff(cached.staff);
                        if (Array.isArray(cached.resources)) setResources(cached.resources);
                        if (Array.isArray(cached.projects)) setProjects(cached.projects);
                        if (Array.isArray(cached.nptel)) setNptel(cached.nptel);
                        if (Array.isArray(cached.highlights)) setHighlights(cached.highlights);
                        if (Array.isArray(cached.festSubEvents)) setFestSubEvents(cached.festSubEvents);
                        if (cached.festGalleries) setFestGalleries({ ...DEFAULT_FEST_GALLERIES, ...cached.festGalleries });
                        if (Array.isArray(cached.toppers)) setToppers(cached.toppers);
                        if (Array.isArray(cached.domainAwards)) setDomainAwards(cached.domainAwards);
                        if (cached.homeConfig) setHomeConfig(mapHomeConfig(cached.homeConfig));
                        setLoading(false);
                    }
                } catch {
                    // Ignore cache read failures
                }
            }

            if (!isSupabaseConfigured || !supabase) {
                if (isMounted) {
                    setLoading(false);
                    setSynced(true);
                }
                return;
            }

            try {
                await refreshContent();
            } finally {
                if (isMounted) {
                    setLoading(false);
                    setSynced(true);
                }
            }
        };

        // Queue in microtask to prevent cascading synchronous render during effect mounting
        queueMicrotask(() => {
            init();
        });

        // Cross-Tab Message Handlers
        const handleSyncMessage = (msg: SyncMessage) => {
            if (!msg) return;
            if (msg.type === 'SYNC_REFRESH') {
                refreshContent();
            } else if (msg.type === 'PATCH') {
                applyRealtimePatch(
                    msg.table,
                    msg.eventType,
                    msg.item,
                    msg.id ? { id: msg.id } : undefined
                );
            } else if (msg.type === 'SET_STATE') {
                applySetState(msg.table, msg.data);
            }
        };

        let bc: BroadcastChannel | null = null;
        if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
            bc = new BroadcastChannel('shaids-live-sync');
            bc.onmessage = (event) => {
                handleSyncMessage(event.data);
            };
        }

        const handleStorage = (e: StorageEvent) => {
            if (e.key === 'shaids_live_signal' && e.newValue) {
                try {
                    const parsed = JSON.parse(e.newValue);
                    handleSyncMessage(parsed);
                } catch {
                    // Ignore malformed storage events
                }
            }
        };
        window.addEventListener('storage', handleStorage);

        // Supabase Realtime WebSocket Connection: Ultra-fast ~20ms push updates directly from Postgres
        let channel: ReturnType<NonNullable<typeof supabase>['channel']> | null = null;
        if (isSupabaseConfigured && supabase) {
            channel = supabase
                .channel('shaids-realtime-ultra')
                .on(
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    'postgres_changes' as any,
                    { event: '*', schema: 'public' },
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    (payload: any) => {
                        applyRealtimePatch(
                            payload.table,
                            payload.eventType as 'INSERT' | 'UPDATE' | 'DELETE',
                            payload.new,
                            payload.old
                        );
                        // Non-blocking targeted single-table consistency check (and snapshot cache update)
                        scheduleSingleTableRefresh(payload.table);
                    }
                )
                .subscribe((status) => {
                    if (status === 'CHANNEL_ERROR') {
                        // Channel connection error (e.g., Supabase offline or paused)
                    }
                });
        }

        // Adaptive Heartbeat & Instant Tab Focus Revalidation
        // Only polls when window is active & visible (saves 100% CPU & battery when in background)
        let heartbeatInterval: ReturnType<typeof setInterval> | null = null;
        let lastCheckTime = Date.now();

        const triggerSmartCheck = () => {
            if (typeof document !== 'undefined' && document.hidden) return;
            const now = Date.now();
            if (now - lastCheckTime > 15000) {
                lastCheckTime = now;
                refreshContent();
            }
        };

        const handleVisibilityChange = () => {
            if (typeof document !== 'undefined' && !document.hidden) {
                triggerSmartCheck();
                if (!heartbeatInterval) {
                    heartbeatInterval = setInterval(triggerSmartCheck, 30000);
                }
            } else {
                if (heartbeatInterval) {
                    clearInterval(heartbeatInterval);
                    heartbeatInterval = null;
                }
            }
        };

        if (typeof document !== 'undefined' && !document.hidden) {
            heartbeatInterval = setInterval(triggerSmartCheck, 30000);
        }

        document.addEventListener('visibilitychange', handleVisibilityChange);
        window.addEventListener('focus', triggerSmartCheck);
        window.addEventListener('online', triggerSmartCheck);

        return () => {
            isMounted = false;
            if (bc) bc.close();
            window.removeEventListener('storage', handleStorage);
            if (channel && supabase) supabase.removeChannel(channel);
            if (heartbeatInterval) clearInterval(heartbeatInterval);
            Object.keys(singleTableTimers).forEach((key) => {
                clearTimeout(singleTableTimers[key]);
                delete singleTableTimers[key];
            });
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            window.removeEventListener('focus', triggerSmartCheck);
            window.removeEventListener('online', triggerSmartCheck);
        };
    }, [refreshContent, applyRealtimePatch, applySetState, scheduleSingleTableRefresh]);

    // --- SUPABASE-CONFIRMED MUTATION OPERATIONS ---

    // EVENTS
    const saveEvent = async (event: EventItem): Promise<boolean> => {
        try {
            if (!isSupabaseConfigured || !supabase) {
                toast.error('Live Supabase Database is not configured!');
                return false;
            }

            const existingEvent = events.find(e => e.id === event.id);
            const validId = event.id && isValidUUID(event.id) ? event.id : (existingEvent ? existingEvent.id : generateUUID());
            const eventToSave: EventItem = { ...event, id: validId, academicYear: event.academicYear || '2026-27' };

            const payload = {
                id: eventToSave.id,
                title: eventToSave.title,
                description: eventToSave.description || '',
                long_description: eventToSave.long_description || null,
                date: eventToSave.date,
                end_date: eventToSave.end_date || null,
                time: eventToSave.time || null,
                location: eventToSave.location,
                image_url: eventToSave.image_url || null,
                type: eventToSave.type || null,
                category: eventToSave.category || null,
                organizer: eventToSave.organizer || null,
                brochure_url: eventToSave.brochure_url || null,
                registration_url: eventToSave.registration_url || null,
                has_registration: Boolean(eventToSave.has_registration),
                is_past: Boolean(eventToSave.is_past),
                gallery_images: eventToSave.gallery_images || [],
                academic_year: eventToSave.academicYear || '2026-27'
            };

            const { data, error } = await supabase.from('events').upsert(payload).select();

            if (error) {
                console.error('Supabase Events Save Error:', error);
                toast.error(`Supabase DB Error: ${error.message}`);
                return false;
            }

            // Clean up replaced media only after DB persistence is confirmed
            if (existingEvent) {
                if (existingEvent.image_url && existingEvent.image_url !== eventToSave.image_url) {
                    deleteMediaFile(existingEvent.image_url);
                }
                if (existingEvent.brochure_url && existingEvent.brochure_url !== eventToSave.brochure_url) {
                    deleteMediaFile(existingEvent.brochure_url);
                }
                if (existingEvent.gallery_images) {
                    const newGallery = eventToSave.gallery_images || [];
                    existingEvent.gallery_images.forEach(img => {
                        if (!newGallery.includes(img)) deleteMediaFile(img);
                    });
                }
            }

            const saved = data && data[0] ? mapEvent(data[0]) : eventToSave;
            const nextEvents = existingEvent
                ? events.map(e => e.id === saved.id ? saved : e)
                : [saved, ...events];
            setEvents(nextEvents);
            patchCacheSnapshot({ events: nextEvents });
            broadcastSync({ type: 'PATCH', table: 'events', eventType: existingEvent ? 'UPDATE' : 'INSERT', item: saved });

            toast.success('Event saved live!');
            scheduleSingleTableRefresh('events');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to save event';
            console.error('Save Event Error:', err);
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    const deleteEvent = async (id: string): Promise<boolean> => {
        try {
            const target = events.find(e => e.id === id);

            if (isValidUUID(id)) {
                if (!isSupabaseConfigured || !supabase) {
                    toast.error('Live Supabase Database is not configured!');
                    return false;
                }

                const { error } = await supabase.from('events').delete().eq('id', id);
                if (error) {
                    console.error('Supabase Events Delete Error:', error);
                    toast.error(`Supabase Delete Error: ${error.message}`);
                    return false;
                }
            }

            if (target) {
                if (target.image_url) deleteMediaFile(target.image_url);
                if (target.brochure_url) deleteMediaFile(target.brochure_url);
                if (target.gallery_images) target.gallery_images.forEach(img => deleteMediaFile(img));
            }

            const nextEvents = events.filter(e => e.id !== id);
            setEvents(nextEvents);
            patchCacheSnapshot({ events: nextEvents });
            broadcastSync({ type: 'PATCH', table: 'events', eventType: 'DELETE', id });

            toast.success(isValidUUID(id) ? 'Event deleted live!' : 'Event deleted!');
            if (isValidUUID(id)) scheduleSingleTableRefresh('events');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to delete event';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    // TEAM
    const saveTeamMember = async (member: TeamMember): Promise<boolean> => {
        try {
            if (!isSupabaseConfigured || !supabase) {
                toast.error('Live Supabase Database is not configured!');
                return false;
            }

            const existingMember = team.find(m => m.id === member.id);
            const validId = member.id && isValidUUID(member.id) ? member.id : (existingMember ? existingMember.id : generateUUID());
            const memberToSave: TeamMember = { ...member, id: validId, academicYear: member.academicYear || '2026-27' };

            const payload = {
                id: memberToSave.id,
                name: memberToSave.name,
                role: memberToSave.role,
                category: memberToSave.category || 'Core Committee',
                image_url: memberToSave.image_url || null,
                github: memberToSave.github || null,
                linkedin: memberToSave.linkedin || null,
                instagram: memberToSave.instagram || null,
                email: memberToSave.email || null,
                bio: memberToSave.bio || null,
                graduation_year: memberToSave.graduation_year || null,
                skills: memberToSave.skills || [],
                achievements: memberToSave.achievements || [],
                academic_year: memberToSave.academicYear || '2026-27'
            };

            const { data, error } = await supabase.from('team').upsert(payload).select();

            if (error) {
                console.error('Supabase Team Save Error:', error);
                toast.error(`Supabase DB Error: ${error.message}`);
                return false;
            }

            if (existingMember && existingMember.image_url && existingMember.image_url !== memberToSave.image_url) {
                deleteMediaFile(existingMember.image_url);
            }

            const saved = data && data[0] ? mapTeam(data[0]) : memberToSave;
            const nextTeam = existingMember
                ? team.map(m => m.id === saved.id ? saved : m)
                : [...team, saved];
            setTeam(nextTeam);
            patchCacheSnapshot({ team: nextTeam });
            broadcastSync({ type: 'PATCH', table: 'team', eventType: existingMember ? 'UPDATE' : 'INSERT', item: saved });

            toast.success('Team member saved live!');
            scheduleSingleTableRefresh('team');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to save team member';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    const deleteTeamMember = async (id: string): Promise<boolean> => {
        try {
            const target = team.find(m => m.id === id);

            if (isValidUUID(id)) {
                if (!isSupabaseConfigured || !supabase) {
                    toast.error('Live Supabase Database is not configured!');
                    return false;
                }

                const { error } = await supabase.from('team').delete().eq('id', id);
                if (error) {
                    console.error('Supabase Team Delete Error:', error);
                    toast.error(`Supabase Delete Error: ${error.message}`);
                    return false;
                }
            }

            if (target?.image_url) deleteMediaFile(target.image_url);

            const nextTeam = team.filter(m => m.id !== id);
            setTeam(nextTeam);
            patchCacheSnapshot({ team: nextTeam });
            broadcastSync({ type: 'PATCH', table: 'team', eventType: 'DELETE', id });

            toast.success(isValidUUID(id) ? 'Team member deleted live!' : 'Team member deleted!');
            if (isValidUUID(id)) scheduleSingleTableRefresh('team');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to delete team member';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    const reorderTeamMembers = async (reordered: TeamMember[]): Promise<boolean> => {
        try {
            const baseTime = Date.now() - (reordered.length * 10000);
            const updated = reordered.map((m, idx) => ({
                ...m,
                display_order: idx + 1,
                created_at: new Date(baseTime + idx * 1000).toISOString()
            }));

            if (isSupabaseConfigured && supabase) {
                const upsertData = updated.map(m => ({
                    id: m.id,
                    name: m.name,
                    role: m.role,
                    category: m.category || 'Core Committee',
                    image_url: m.image_url || null,
                    github: m.github || null,
                    linkedin: m.linkedin || null,
                    instagram: m.instagram || null,
                    email: m.email || null,
                    bio: m.bio || null,
                    graduation_year: m.graduation_year || null,
                    skills: m.skills || [],
                    achievements: m.achievements || [],
                    academic_year: m.academicYear || '2026-27',
                    created_at: m.created_at
                }));
                const { error } = await supabase.from('team').upsert(upsertData);
                if (error) {
                    console.error('Supabase Reorder Team Error:', error);
                    toast.error(`Reorder Error: ${error.message}`);
                    return false;
                }
                scheduleSingleTableRefresh('team');
            }

            setTeam(updated);
            patchCacheSnapshot({ team: updated });
            broadcastSync({ type: 'SET_STATE', table: 'team', data: updated });
            toast.success('Team order updated and synced live!');
            return true;
        } catch (err: unknown) {
            console.error('Reorder Team Error:', err);
            toast.error('Failed to reorder team members');
            return false;
        }
    };

    // STAFF
    const saveStaffMember = async (member: StaffMember): Promise<boolean> => {
        try {
            if (!isSupabaseConfigured || !supabase) {
                toast.error('Live Supabase Database is not configured!');
                return false;
            }

            const existingMember = staff.find(m => m.id === member.id);
            const validId = member.id && isValidUUID(member.id) ? member.id : (existingMember ? existingMember.id : generateUUID());
            const memberToSave: StaffMember = { ...member, id: validId };

            const payload = {
                id: memberToSave.id,
                name: memberToSave.name,
                designation: memberToSave.designation,
                department: memberToSave.department || 'Artificial Intelligence & Data Science',
                qualification: memberToSave.qualification || null,
                expertise: memberToSave.expertise || [],
                email: memberToSave.email || null,
                image_url: memberToSave.image_url || null,
                bio: memberToSave.bio || null
            };

            const { data, error } = await supabase.from('staff').upsert(payload).select();

            if (error) {
                console.error('Supabase Staff Save Error:', error);
                toast.error(`Supabase DB Error: ${error.message}`);
                return false;
            }

            if (existingMember && existingMember.image_url && existingMember.image_url !== memberToSave.image_url) {
                deleteMediaFile(existingMember.image_url);
            }

            const saved = data && data[0] ? mapStaff(data[0]) : memberToSave;
            const nextStaff = existingMember
                ? staff.map(m => m.id === saved.id ? saved : m)
                : [...staff, saved];
            setStaff(nextStaff);
            patchCacheSnapshot({ staff: nextStaff });
            broadcastSync({ type: 'PATCH', table: 'staff', eventType: existingMember ? 'UPDATE' : 'INSERT', item: saved });

            toast.success('Faculty member saved live!');
            scheduleSingleTableRefresh('staff');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to save faculty member';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    const deleteStaffMember = async (id: string): Promise<boolean> => {
        try {
            const target = staff.find(m => m.id === id);

            if (isValidUUID(id)) {
                if (!isSupabaseConfigured || !supabase) {
                    toast.error('Live Supabase Database is not configured!');
                    return false;
                }

                const { error } = await supabase.from('staff').delete().eq('id', id);
                if (error) {
                    console.error('Supabase Staff Delete Error:', error);
                    toast.error(`Supabase Delete Error: ${error.message}`);
                    return false;
                }
            }

            if (target?.image_url) deleteMediaFile(target.image_url);

            const nextStaff = staff.filter(s => s.id !== id);
            setStaff(nextStaff);
            patchCacheSnapshot({ staff: nextStaff });
            broadcastSync({ type: 'PATCH', table: 'staff', eventType: 'DELETE', id });

            toast.success(isValidUUID(id) ? 'Faculty member deleted live!' : 'Faculty member deleted!');
            if (isValidUUID(id)) scheduleSingleTableRefresh('staff');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to delete faculty member';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    const reorderStaffMembers = async (reordered: StaffMember[]): Promise<boolean> => {
        try {
            const baseTime = Date.now() - (reordered.length * 10000);
            const updated = reordered.map((m, idx) => ({
                ...m,
                display_order: idx + 1,
                created_at: new Date(baseTime + idx * 1000).toISOString()
            }));

            if (isSupabaseConfigured && supabase) {
                const upsertData = updated.map(m => ({
                    id: m.id,
                    name: m.name,
                    designation: m.designation,
                    department: m.department || 'Artificial Intelligence & Data Science',
                    qualification: m.qualification || null,
                    expertise: m.expertise || [],
                    email: m.email || null,
                    image_url: m.image_url || null,
                    bio: m.bio || null,
                    created_at: m.created_at
                }));
                const { error } = await supabase.from('staff').upsert(upsertData);
                if (error) {
                    console.error('Supabase Reorder Staff Error:', error);
                    toast.error(`Reorder Error: ${error.message}`);
                    return false;
                }
                scheduleSingleTableRefresh('staff');
            }

            setStaff(updated);
            patchCacheSnapshot({ staff: updated });
            broadcastSync({ type: 'SET_STATE', table: 'staff', data: updated });
            toast.success('Faculty order updated and synced live!');
            return true;
        } catch (err: unknown) {
            console.error('Reorder Staff Error:', err);
            toast.error('Failed to reorder faculty members');
            return false;
        }
    };

    // RESOURCES
    const saveResource = async (resource: ResourceItem): Promise<boolean> => {
        try {
            if (!isSupabaseConfigured || !supabase) {
                toast.error('Live Supabase Database is not configured!');
                return false;
            }

            const existingResource = resources.find(r => r.id === resource.id);
            const validId = resource.id && isValidUUID(resource.id) ? resource.id : (existingResource ? existingResource.id : generateUUID());
            const resourceToSave: ResourceItem = { ...resource, id: validId };

            const payload = {
                id: resourceToSave.id,
                title: resourceToSave.title,
                description: resourceToSave.description || '',
                category: resourceToSave.category,
                link: resourceToSave.link,
                tags: resourceToSave.tags || [],
                author: resourceToSave.author || null
            };

            const { data, error } = await supabase.from('resources').upsert(payload).select();

            if (error) {
                console.error('Supabase Resource Save Error:', error);
                toast.error(`Supabase DB Error: ${error.message}`);
                return false;
            }

            const saved = data && data[0] ? mapResource(data[0]) : resourceToSave;
            const nextResources = existingResource
                ? resources.map(r => r.id === saved.id ? saved : r)
                : [saved, ...resources];
            setResources(nextResources);
            patchCacheSnapshot({ resources: nextResources });
            broadcastSync({ type: 'PATCH', table: 'resources', eventType: existingResource ? 'UPDATE' : 'INSERT', item: saved });

            toast.success('Resource saved live!');
            scheduleSingleTableRefresh('resources');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to save resource';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    const deleteResource = async (id: string): Promise<boolean> => {
        try {
            if (isValidUUID(id)) {
                if (!isSupabaseConfigured || !supabase) {
                    toast.error('Live Supabase Database is not configured!');
                    return false;
                }

                const { error } = await supabase.from('resources').delete().eq('id', id);
                if (error) {
                    console.error('Supabase Resource Delete Error:', error);
                    toast.error(`Supabase Delete Error: ${error.message}`);
                    return false;
                }
            }

            const nextResources = resources.filter(r => r.id !== id);
            setResources(nextResources);
            patchCacheSnapshot({ resources: nextResources });
            broadcastSync({ type: 'PATCH', table: 'resources', eventType: 'DELETE', id });

            toast.success(isValidUUID(id) ? 'Resource deleted live!' : 'Resource deleted!');
            if (isValidUUID(id)) scheduleSingleTableRefresh('resources');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to delete resource';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    // PROJECTS
    const saveProject = async (project: ProjectItem): Promise<boolean> => {
        try {
            if (!isSupabaseConfigured || !supabase) {
                toast.error('Live Supabase Database is not configured!');
                return false;
            }

            const existing = projects.find(p => p.id === project.id);
            const validId = project.id && isValidUUID(project.id) ? project.id : (existing ? existing.id : generateUUID());
            const toSave: ProjectItem = { ...project, id: validId, academicYear: project.academicYear || '2026-27' };

            const payload = {
                id: toSave.id,
                title: toSave.title,
                category: toSave.category || 'AI & Data Science',
                abstract: toSave.abstract || '',
                team: toSave.team || [],
                advisor: toSave.advisor || '',
                tech_stack: toSave.techStack || [],
                image: toSave.image || null,
                gallery: toSave.gallery || [],
                github: toSave.github || null,
                demo: toSave.demo || null,
                academic_year: toSave.academicYear || '2026-27'
            };

            const { data, error } = await supabase.from('projects').upsert(payload).select();

            if (error) {
                console.error('Supabase Project Save Error:', error);
                toast.error(`Supabase DB Error: ${error.message}`);
                return false;
            }

            if (existing) {
                if (existing.image && existing.image !== toSave.image) deleteMediaFile(existing.image);
                if (existing.gallery) {
                    const newGallery = toSave.gallery || [];
                    existing.gallery.forEach(img => {
                        if (!newGallery.includes(img)) deleteMediaFile(img);
                    });
                }
            }

            const saved = data && data[0] ? mapProject(data[0]) : toSave;
            const nextProjects = existing
                ? projects.map(p => p.id === saved.id ? saved : p)
                : [saved, ...projects];
            setProjects(nextProjects);
            patchCacheSnapshot({ projects: nextProjects });
            broadcastSync({ type: 'PATCH', table: 'projects', eventType: existing ? 'UPDATE' : 'INSERT', item: saved });

            toast.success('Project saved live!');
            scheduleSingleTableRefresh('projects');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to save project';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    const deleteProject = async (id: string): Promise<boolean> => {
        try {
            const target = projects.find(p => p.id === id);

            if (isValidUUID(id)) {
                if (!isSupabaseConfigured || !supabase) {
                    toast.error('Live Supabase Database is not configured!');
                    return false;
                }

                const { error } = await supabase.from('projects').delete().eq('id', id);
                if (error) {
                    console.error('Supabase Project Delete Error:', error);
                    toast.error(`Supabase Delete Error: ${error.message}`);
                    return false;
                }
            }

            if (target) {
                if (target.image) deleteMediaFile(target.image);
                if (target.gallery) target.gallery.forEach(img => deleteMediaFile(img));
            }

            const nextProjects = projects.filter(p => p.id !== id);
            setProjects(nextProjects);
            patchCacheSnapshot({ projects: nextProjects });
            broadcastSync({ type: 'PATCH', table: 'projects', eventType: 'DELETE', id });

            toast.success(isValidUUID(id) ? 'Project deleted live!' : 'Project deleted!');
            if (isValidUUID(id)) scheduleSingleTableRefresh('projects');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to delete project';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    // NPTEL
    const saveNptel = async (item: NptelItem): Promise<boolean> => {
        try {
            if (!isSupabaseConfigured || !supabase) {
                toast.error('Live Supabase Database is not configured!');
                return false;
            }

            const existing = nptel.find(n => n.id === item.id);
            const validId = item.id && isValidUUID(item.id) ? item.id : (existing ? existing.id : generateUUID());
            const toSave: NptelItem = { ...item, id: validId, academicYear: item.academicYear || '2026-27' };

            const payload = {
                id: toSave.id,
                name: toSave.name,
                course: toSave.course,
                cert: toSave.cert || 'NPTEL Elite',
                score: toSave.score || '',
                year: toSave.year || '',
                is_faculty: Boolean(toSave.isFaculty),
                academic_year: toSave.academicYear || '2026-27'
            };

            const { data, error } = await supabase.from('nptel').upsert(payload).select();

            if (error) {
                console.error('Supabase NPTEL Save Error:', error);
                toast.error(`Supabase DB Error: ${error.message}`);
                return false;
            }

            const saved = data && data[0] ? mapNptel(data[0]) : toSave;
            const nextNptel = existing
                ? nptel.map(n => n.id === saved.id ? saved : n)
                : [saved, ...nptel];
            setNptel(nextNptel);
            patchCacheSnapshot({ nptel: nextNptel });
            broadcastSync({ type: 'PATCH', table: 'nptel', eventType: existing ? 'UPDATE' : 'INSERT', item: saved });

            toast.success('NPTEL record saved live!');
            scheduleSingleTableRefresh('nptel');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to save NPTEL record';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    const deleteNptel = async (id: string): Promise<boolean> => {
        try {
            if (isValidUUID(id)) {
                if (!isSupabaseConfigured || !supabase) {
                    toast.error('Live Supabase Database is not configured!');
                    return false;
                }

                const { error } = await supabase.from('nptel').delete().eq('id', id);
                if (error) {
                    console.error('Supabase NPTEL Delete Error:', error);
                    toast.error(`Supabase Delete Error: ${error.message}`);
                    return false;
                }
            }

            const nextNptel = nptel.filter(n => n.id !== id);
            setNptel(nextNptel);
            patchCacheSnapshot({ nptel: nextNptel });
            broadcastSync({ type: 'PATCH', table: 'nptel', eventType: 'DELETE', id });

            toast.success(isValidUUID(id) ? 'NPTEL record deleted live!' : 'NPTEL record deleted!');
            if (isValidUUID(id)) scheduleSingleTableRefresh('nptel');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to delete NPTEL record';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    // HIGHLIGHTS
    const saveHighlight = async (item: HighlightItem): Promise<boolean> => {
        try {
            if (!isSupabaseConfigured || !supabase) {
                toast.error('Live Supabase Database is not configured!');
                return false;
            }

            const existing = highlights.find(h => h.id === item.id);
            const validId = item.id && isValidUUID(item.id) ? item.id : (existing ? existing.id : generateUUID());
            const toSave: HighlightItem = { ...item, id: validId, academicYear: item.academicYear || '2026-27' };

            const payload = {
                id: toSave.id,
                title: toSave.title,
                category: toSave.category || 'Department Highlight',
                team: toSave.team || 'Department Team',
                location: toSave.location || 'ACPCE',
                date: toSave.date || '2026',
                description: toSave.description || '',
                achievement: toSave.achievement || null,
                image: toSave.image || null,
                gallery: toSave.gallery || [],
                academic_year: toSave.academicYear || '2026-27'
            };

            const { data, error } = await supabase.from('highlights').upsert(payload).select();

            if (error) {
                console.error('Supabase Highlight Save Error:', error);
                toast.error(`Supabase DB Error: ${error.message}`);
                return false;
            }

            if (existing) {
                if (existing.image && existing.image !== toSave.image) deleteMediaFile(existing.image);
                if (existing.gallery) {
                    const newGallery = toSave.gallery || [];
                    existing.gallery.forEach(img => {
                        if (!newGallery.includes(img)) deleteMediaFile(img);
                    });
                }
            }

            const saved = data && data[0] ? mapHighlight(data[0]) : toSave;
            const nextHighlights = existing
                ? highlights.map(h => h.id === saved.id ? saved : h)
                : [saved, ...highlights];
            setHighlights(nextHighlights);
            patchCacheSnapshot({ highlights: nextHighlights });
            broadcastSync({ type: 'PATCH', table: 'highlights', eventType: existing ? 'UPDATE' : 'INSERT', item: saved });

            toast.success('Highlight saved live!');
            scheduleSingleTableRefresh('highlights');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to save highlight';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    const deleteHighlight = async (id: string): Promise<boolean> => {
        try {
            const target = highlights.find(h => h.id === id);

            if (isValidUUID(id)) {
                if (!isSupabaseConfigured || !supabase) {
                    toast.error('Live Supabase Database is not configured!');
                    return false;
                }

                const { error } = await supabase.from('highlights').delete().eq('id', id);
                if (error) {
                    console.error('Supabase Highlight Delete Error:', error);
                    toast.error(`Supabase Delete Error: ${error.message}`);
                    return false;
                }
            }

            if (target) {
                if (target.image) deleteMediaFile(target.image);
                if (target.gallery) target.gallery.forEach(img => deleteMediaFile(img));
            }

            const nextHighlights = highlights.filter(h => h.id !== id);
            setHighlights(nextHighlights);
            patchCacheSnapshot({ highlights: nextHighlights });
            broadcastSync({ type: 'PATCH', table: 'highlights', eventType: 'DELETE', id });

            toast.success(isValidUUID(id) ? 'Highlight deleted live!' : 'Highlight deleted!');
            if (isValidUUID(id)) scheduleSingleTableRefresh('highlights');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to delete highlight';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    // FEST SUB EVENTS
    const saveFestSubEvent = async (subEvent: FestSubEvent): Promise<boolean> => {
        try {
            if (!isSupabaseConfigured || !supabase) {
                toast.error('Live Supabase Database is not configured!');
                return false;
            }

            const existing = festSubEvents.find(f => f.id === subEvent.id);
            const validId = subEvent.id && isValidUUID(subEvent.id) ? subEvent.id : (existing ? existing.id : generateUUID());
            const toSave: FestSubEvent = { ...subEvent, id: validId, academicYear: subEvent.academicYear || '2026-27' };

            const payload = {
                id: toSave.id,
                fest_id: toSave.festId,
                title: toSave.title,
                organizer: toSave.organizer || 'SHAIDS Committee',
                winner: toSave.winner || 'TBD',
                runner_up: toSave.runnerUp || 'TBD',
                desc_text: toSave.desc || '',
                detailed_info: toSave.detailedInfo || null,
                image: toSave.image || null,
                event_gallery: toSave.eventGallery || [],
                academic_year: toSave.academicYear || '2026-27'
            };

            const { data, error } = await supabase.from('fest_sub_events').upsert(payload).select();

            if (error) {
                console.error('Supabase Fest Sub Event Save Error:', error);
                toast.error(`Supabase DB Error: ${error.message}`);
                return false;
            }

            if (existing) {
                if (existing.image && existing.image !== toSave.image) deleteMediaFile(existing.image);
                if (existing.eventGallery) {
                    const newGallery = toSave.eventGallery || [];
                    existing.eventGallery.forEach(img => {
                        if (!newGallery.includes(img)) deleteMediaFile(img);
                    });
                }
            }

            const saved = data && data[0] ? mapFestSubEvent(data[0]) : toSave;
            const nextSubEvents = existing
                ? festSubEvents.map(f => f.id === saved.id ? saved : f)
                : [saved, ...festSubEvents];
            setFestSubEvents(nextSubEvents);
            patchCacheSnapshot({ festSubEvents: nextSubEvents });
            broadcastSync({ type: 'PATCH', table: 'fest_sub_events', eventType: existing ? 'UPDATE' : 'INSERT', item: saved });

            toast.success('Fest sub-event saved live!');
            scheduleSingleTableRefresh('fest_sub_events');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to save fest sub-event';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    const deleteFestSubEvent = async (id: string): Promise<boolean> => {
        try {
            const target = festSubEvents.find(f => f.id === id);

            if (isValidUUID(id)) {
                if (!isSupabaseConfigured || !supabase) {
                    toast.error('Live Supabase Database is not configured!');
                    return false;
                }

                const { error } = await supabase.from('fest_sub_events').delete().eq('id', id);
                if (error) {
                    console.error('Supabase Fest Delete Error:', error);
                    toast.error(`Supabase Delete Error: ${error.message}`);
                    return false;
                }
            }

            if (target) {
                if (target.image) deleteMediaFile(target.image);
                if (target.eventGallery) target.eventGallery.forEach(img => deleteMediaFile(img));
            }

            const nextSubEvents = festSubEvents.filter(f => f.id !== id);
            setFestSubEvents(nextSubEvents);
            patchCacheSnapshot({ festSubEvents: nextSubEvents });
            broadcastSync({ type: 'PATCH', table: 'fest_sub_events', eventType: 'DELETE', id });

            toast.success(isValidUUID(id) ? 'Fest sub-event deleted live!' : 'Fest sub-event deleted!');
            if (isValidUUID(id)) scheduleSingleTableRefresh('fest_sub_events');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to delete fest sub-event';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    const saveFestGallery = async (festId: 'vectors' | 'kurukshetra' | 'rhythms', gallery: string[]): Promise<boolean> => {
        try {
            if (!isSupabaseConfigured || !supabase) {
                toast.error('Live Supabase Database is not configured!');
                return false;
            }

            const oldList = festGalleries[festId] || [];

            const { error } = await supabase.from('fest_galleries').upsert({
                id: festId,
                gallery,
                updated_at: new Date().toISOString()
            });

            if (error) {
                console.error('Supabase Fest Gallery Save Error:', error);
                toast.error(`Supabase DB Error: ${error.message}`);
                return false;
            }

            oldList.forEach(img => {
                if (!gallery.includes(img)) deleteMediaFile(img);
            });

            const nextGalleries: FestGalleries = { ...festGalleries, [festId]: gallery };
            setFestGalleries(nextGalleries);
            patchCacheSnapshot({ festGalleries: nextGalleries });
            broadcastSync({ type: 'PATCH', table: 'fest_galleries', eventType: 'UPDATE', item: { id: festId, gallery } });

            toast.success(`${festId.toUpperCase()} fest gallery updated live!`);
            scheduleSingleTableRefresh('fest_galleries');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to save fest gallery';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    // TOPPERS
    const saveTopper = async (item: TopperItem): Promise<boolean> => {
        try {
            if (!isSupabaseConfigured || !supabase) {
                toast.error('Live Supabase Database is not configured!');
                return false;
            }

            const existing = toppers.find(t => t.id === item.id);
            const validId = item.id && isValidUUID(item.id) ? item.id : (existing ? existing.id : generateUUID());
            const toSave: TopperItem = { ...item, id: validId };

            const payload = {
                id: toSave.id,
                sem_type: toSave.semType,
                year_batch: toSave.yearBatch,
                rank: toSave.rank,
                name: toSave.name,
                sgpa: toSave.sgpa
            };

            const { data, error } = await supabase.from('toppers').upsert(payload).select();

            if (error) {
                console.error('Supabase Topper Save Error:', error);
                toast.error(`Supabase DB Error: ${error.message}`);
                return false;
            }

            const saved = data && data[0] ? mapTopper(data[0]) : toSave;
            const nextToppers = existing
                ? toppers.map(t => t.id === saved.id ? saved : t)
                : [...toppers, saved];
            setToppers(nextToppers);
            patchCacheSnapshot({ toppers: nextToppers });
            broadcastSync({ type: 'PATCH', table: 'toppers', eventType: existing ? 'UPDATE' : 'INSERT', item: saved });

            toast.success('Academic topper saved live!');
            scheduleSingleTableRefresh('toppers');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to save topper record';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    const deleteTopper = async (id: string): Promise<boolean> => {
        try {
            if (isValidUUID(id)) {
                if (!isSupabaseConfigured || !supabase) {
                    toast.error('Live Supabase Database is not configured!');
                    return false;
                }

                const { error } = await supabase.from('toppers').delete().eq('id', id);
                if (error) {
                    console.error('Supabase Topper Delete Error:', error);
                    toast.error(`Supabase Delete Error: ${error.message}`);
                    return false;
                }
            }

            const nextToppers = toppers.filter(t => t.id !== id);
            setToppers(nextToppers);
            patchCacheSnapshot({ toppers: nextToppers });
            broadcastSync({ type: 'PATCH', table: 'toppers', eventType: 'DELETE', id });

            toast.success(isValidUUID(id) ? 'Topper record deleted live!' : 'Topper record deleted!');
            if (isValidUUID(id)) scheduleSingleTableRefresh('toppers');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to delete topper record';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    // DOMAIN AWARDS
    const saveDomainAward = async (item: DomainAwardItem): Promise<boolean> => {
        try {
            if (!isSupabaseConfigured || !supabase) {
                toast.error('Live Supabase Database is not configured!');
                return false;
            }

            const existing = domainAwards.find(d => d.id === item.id);
            const validId = item.id && isValidUUID(item.id) ? item.id : (existing ? existing.id : generateUUID());
            const toSave: DomainAwardItem = { ...item, id: validId };

            const payload = {
                id: toSave.id,
                title: toSave.title,
                recipient: toSave.recipient,
                domain: toSave.domain
            };

            const { data, error } = await supabase.from('domain_awards').upsert(payload).select();

            if (error) {
                console.error('Supabase Domain Award Save Error:', error);
                toast.error(`Supabase DB Error: ${error.message}`);
                return false;
            }

            const saved = data && data[0] ? mapDomainAward(data[0]) : toSave;
            const nextAwards = existing
                ? domainAwards.map(d => d.id === saved.id ? saved : d)
                : [...domainAwards, saved];
            setDomainAwards(nextAwards);
            patchCacheSnapshot({ domainAwards: nextAwards });
            broadcastSync({ type: 'PATCH', table: 'domain_awards', eventType: existing ? 'UPDATE' : 'INSERT', item: saved });

            toast.success('Domain award saved live!');
            scheduleSingleTableRefresh('domain_awards');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to save domain award';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    const deleteDomainAward = async (id: string): Promise<boolean> => {
        try {
            if (isValidUUID(id)) {
                if (!isSupabaseConfigured || !supabase) {
                    toast.error('Live Supabase Database is not configured!');
                    return false;
                }

                const { error } = await supabase.from('domain_awards').delete().eq('id', id);
                if (error) {
                    console.error('Supabase Domain Award Delete Error:', error);
                    toast.error(`Supabase Delete Error: ${error.message}`);
                    return false;
                }
            }

            const nextAwards = domainAwards.filter(d => d.id !== id);
            setDomainAwards(nextAwards);
            patchCacheSnapshot({ domainAwards: nextAwards });
            broadcastSync({ type: 'PATCH', table: 'domain_awards', eventType: 'DELETE', id });

            toast.success(isValidUUID(id) ? 'Domain award deleted live!' : 'Domain award deleted!');
            if (isValidUUID(id)) scheduleSingleTableRefresh('domain_awards');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to delete domain award';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    // HOME CONFIG
    const updateHomeConfig = async (config: HomeConfig): Promise<boolean> => {
        try {
            if (!isSupabaseConfigured || !supabase) {
                toast.error('Live Supabase Database is not configured!');
                return false;
            }

            const payload = {
                id: 'default',
                hero_headline: config.hero_headline,
                hero_subtitle: config.hero_subtitle,
                announcement_text: config.announcement_text,
                about_text: config.about_text,
                stat_members: config.stat_members,
                stat_events: config.stat_events,
                stat_workshops: config.stat_workshops,
                image_events: config.image_events || null,
                image_team: config.image_team || null,
                image_resources: config.image_resources || null,
                image_staff: config.image_staff || null,
                updated_at: new Date().toISOString()
            };

            const { data, error } = await supabase.from('home_config').upsert(payload).select();

            if (error) {
                console.error('Supabase Home Config Error:', error);
                toast.error(`Supabase DB Error: ${error.message}`);
                return false;
            }

            // Clean up replaced storage files only after DB persistence succeeds
            if (homeConfig.image_events && homeConfig.image_events !== config.image_events) deleteMediaFile(homeConfig.image_events);
            if (homeConfig.image_team && homeConfig.image_team !== config.image_team) deleteMediaFile(homeConfig.image_team);
            if (homeConfig.image_resources && homeConfig.image_resources !== config.image_resources) deleteMediaFile(homeConfig.image_resources);
            if (homeConfig.image_staff && homeConfig.image_staff !== config.image_staff) deleteMediaFile(homeConfig.image_staff);

            // Clean up any legacy duplicate 'main' row so home_config stays a single canonical 'default' row
            try {
                await supabase.from('home_config').delete().eq('id', 'main');
            } catch {
                // Non-fatal if cleanup policy prevents delete; 'default' already has latest updated_at
            }

            const savedConfig = data && data[0] ? mapHomeConfig(data[0]) : config;
            setHomeConfig(savedConfig);
            patchCacheSnapshot({ homeConfig: savedConfig });
            broadcastSync({ type: 'SET_STATE', table: 'home_config', data: savedConfig });

            toast.success('Homepage details updated live!');
            scheduleSingleTableRefresh('home_config');
            return true;
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to update homepage config';
            toast.error(`Live DB Error: ${msg}`);
            return false;
        }
    };

    const contextValue = useMemo<ContentContextType>(() => ({
        events,
        team,
        staff,
        resources,
        projects,
        nptel,
        highlights,
        festSubEvents,
        festGalleries,
        toppers,
        domainAwards,
        homeConfig,
        loading,
        synced,
        saveEvent,
        deleteEvent,
        saveTeamMember,
        deleteTeamMember,
        reorderTeamMembers,
        saveStaffMember,
        deleteStaffMember,
        reorderStaffMembers,
        saveResource,
        deleteResource,
        saveProject,
        deleteProject,
        saveNptel,
        deleteNptel,
        saveHighlight,
        deleteHighlight,
        saveFestSubEvent,
        deleteFestSubEvent,
        saveFestGallery,
        saveTopper,
        deleteTopper,
        saveDomainAward,
        deleteDomainAward,
        updateHomeConfig
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }), [
        events,
        team,
        staff,
        resources,
        projects,
        nptel,
        highlights,
        festSubEvents,
        festGalleries,
        toppers,
        domainAwards,
        homeConfig,
        loading,
        synced
    ]);

    return (
        <ContentContext.Provider value={contextValue}>
            {children}
        </ContentContext.Provider>
    );
}

export function useContent() {
    const context = useContext(ContentContext);
    if (!context) {
        throw new Error('useContent must be used within a ContentProvider');
    }
    return context;
}
