-- CodeBlind MVP Database Schema

-- 1. Problems Table
CREATE TABLE public.problems (
    id TEXT PRIMARY KEY, -- e.g., '12865'
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    input_desc TEXT NOT NULL,
    output_desc TEXT NOT NULL,
    difficulty TEXT NOT NULL, -- e.g., 'Bronze I', 'Gold V'
    topic TEXT NOT NULL, -- e.g., 'DP', 'BFS'
    time_limit_ms INTEGER DEFAULT 1000,
    memory_limit_mb INTEGER DEFAULT 256,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Submissions Table
CREATE TABLE public.submissions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id), -- Nullable for MVP if anonymous testing is allowed
    problem_id TEXT REFERENCES public.problems(id) NOT NULL,
    language TEXT NOT NULL,
    code TEXT NOT NULL,
    status TEXT NOT NULL, -- 'pending', 'accepted', 'wrong_answer', 'time_limit_exceeded', 'runtime_error', 'compile_error'
    passed_cases INTEGER DEFAULT 0,
    total_cases INTEGER DEFAULT 0,
    runtime_ms INTEGER,
    memory_kb INTEGER,
    failed_diagnostic_tag TEXT, -- e.g., 'loop_direction_error'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. AI Reports (Annotations) Table
CREATE TABLE public.ai_reports (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    submission_id UUID REFERENCES public.submissions(id) ON DELETE CASCADE NOT NULL UNIQUE,
    annotated_code TEXT NOT NULL, -- Code with AI comments injected
    final_comment TEXT NOT NULL, -- Overall feedback
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS (Row Level Security) Setup
ALTER TABLE public.problems ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_reports ENABLE ROW LEVEL SECURITY;

-- Policies (Simplified for MVP)
CREATE POLICY "Problems are viewable by everyone" ON public.problems FOR SELECT USING (true);
CREATE POLICY "Submissions viewable by owner" ON public.submissions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own submissions" ON public.submissions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "AI Reports viewable by owner" ON public.ai_reports FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.submissions WHERE id = ai_reports.submission_id AND user_id = auth.uid())
);
