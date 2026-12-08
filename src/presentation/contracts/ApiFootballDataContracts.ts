import { z } from 'zod';


const emptyQuery = z.object({});


const positiveInteger = z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().positive().safe());
const nonNegativeInteger = z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().nonnegative().safe());
const positiveId = z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().positive().safe());

const text = z.string().trim().min(1);
const competitionId = z.string().trim();


export const AreasApiInputSchema = z.object({
     params: z.object({}).strict(), 
     query: emptyQuery 
    }).strict();

export const AreaApiInputSchema = z.object({ 
    params: z.object({
         id: positiveId }).strict(), 
         query: emptyQuery 
    }).strict();

export const CompetitionsApiInputSchema = z.object({ 
    params: z.object({}).strict(), 
    query: z.object({
         areas: text.optional() }).strict() 
    }).strict();

export const CompetitionApiInputSchema = z.object({
     params: z.object({
         id: competitionId }).strict(), 
         query: emptyQuery 
    }).strict();

export const StandingsApiInputSchema = z.object({
     params: z.object({ 
        id: competitionId }).strict(), 
        query: z.object({
             season: positiveInteger.optional(), 
             matchday: positiveInteger.optional(), 
             date: text.optional() }).strict() 
    }).strict();

export const CompetitionMatchesApiInputSchema = z.object({
     params: z.object({
         id: competitionId }).strict(), 
         query: z.object({ 
            season: positiveInteger.optional(), 
            matchday: positiveInteger.optional(), 
            status: text.optional(), 
            dateFrom: text.optional(), 
            dateTo: text.optional(), 
            stage: text.optional(), 
            group: text.optional() }).strict() 
    }).strict();

export const CompetitionTeamsApiInputSchema = z.object({
     params: z.object({ 
        id: competitionId }).strict(), 
        query: z.object({ 
            season: positiveInteger.optional() }).strict()
     }).strict();


export const ScorersApiInputSchema = z.object({
     params: z.object({
         id: competitionId }).strict(), 
         query: z.object({
             season: positiveInteger.optional(), 
             matchday: positiveInteger.optional(), 
             limit: positiveInteger.optional() }).strict() 
    }).strict();



export const TeamsApiInputSchema = z.object({ 
    params: z.object({}).strict(),
     query: z.object({ 
        limit: positiveInteger.optional(), 
        offset: nonNegativeInteger.optional() }).strict() 
    }).strict();

export const TeamApiInputSchema = z.object({
     params: z.object({
         id: positiveId }).strict(),
         query: emptyQuery 
    }).strict();

export const TeamMatchesApiInputSchema = z.object({
     params: z.object({ 
        id: positiveId }).strict(),
         query: z.object({ 
            dateFrom: text.optional(), 
            dateTo: text.optional(), 
            season: positiveInteger.optional(), 
            competitions: text.optional(), 
            status: text.optional(), 
            venue: z.enum(['HOME', 'AWAY']).optional(), 
            limit: positiveInteger.optional() }).strict() 
    }).strict();

export const PersonApiInputSchema = z.object({
     params: z.object({
         id: positiveId }).strict(),
          query: emptyQuery 
    }).strict();


export const PersonMatchesApiInputSchema = z.object({
     params: z.object({
         id: positiveId }).strict(), 
         query: z.object({
             dateFrom: text.optional(), 
             dateTo: text.optional(),
              status: text.optional(), 
              competitions: text.optional(),
               limit: positiveInteger.optional(), 
               offset: nonNegativeInteger.optional(),
                lineup: z.enum(['STARTING', 'BENCH']).optional(), 
                e: z.enum(['GOAL', 'ASSIST', 'SUB_IN', 'SUB_OUT']).optional()
            }).strict() 
    }).strict();
    
export const MatchesApiInputSchema = z.object({
     params: z.object({}).strict(),
      query: z.object({ 
        competitions: text.optional(), 
        ids: text.optional(), 
        date: text.optional(), 
        dateFrom: text.optional(), 
        dateTo: text.optional(), 
        status: text.optional() }).strict() 
    }).strict();

export const MatchApiInputSchema = z.object({ 
    params: z.object({ 
        id: positiveId }).strict(), 
        query: emptyQuery 
    }).strict();

export const HeadToHeadApiInputSchema = z.object({ 
    params: z.object({
         id: positiveId }).strict(),
          query: z.object({ 
            limit: positiveInteger.optional(),
             dateFrom: text.optional(),
              dateTo: text.optional(),
               competitions: text.optional()
            }).strict() 
    }).strict();

export type AreasApiInput = z.infer<typeof AreasApiInputSchema>;
export type AreaApiInput = z.infer<typeof AreaApiInputSchema>;

export type CompetitionsApiInput = z.infer<typeof CompetitionsApiInputSchema>;
export type CompetitionApiInput = z.infer<typeof CompetitionApiInputSchema>;

export type StandingsApiInput = z.infer<typeof StandingsApiInputSchema>;

export type CompetitionMatchesApiInput = z.infer<typeof CompetitionMatchesApiInputSchema>;
export type CompetitionTeamsApiInput = z.infer<typeof CompetitionTeamsApiInputSchema>;

export type ScorersApiInput = z.infer<typeof ScorersApiInputSchema>;

export type TeamsApiInput = z.infer<typeof TeamsApiInputSchema>;
export type TeamApiInput = z.infer<typeof TeamApiInputSchema>;
export type TeamMatchesApiInput = z.infer<typeof TeamMatchesApiInputSchema>;

export type PersonApiInput = z.infer<typeof PersonApiInputSchema>;
export type PersonMatchesApiInput = z.infer<typeof PersonMatchesApiInputSchema>;

export type MatchesApiInput = z.infer<typeof MatchesApiInputSchema>;
export type MatchApiInput = z.infer<typeof MatchApiInputSchema>;

export type HeadToHeadApiInput = z.infer<typeof HeadToHeadApiInputSchema>;
