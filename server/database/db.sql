--
-- PostgreSQL database dump
--

\restrict pgOWy0gLER5uryCc02fkHuoqj1tYByhuzMqtsts1cuXwz9VhTvgrvGAbJqBsOqp

-- Dumped from database version 18.1
-- Dumped by pg_dump version 18.1

-- Started on 2026-07-31 00:43:38

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 234 (class 1259 OID 17018)
-- Name: budget_allocations; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.budget_allocations (
    allocation_id integer NOT NULL,
    fund_id integer NOT NULL,
    fiscal_year integer NOT NULL,
    office_name character varying(150) NOT NULL,
    uacs_code character varying(50),
    account_name character varying(255) NOT NULL,
    appropriation numeric(15,2) DEFAULT 0,
    allotment numeric(15,2) DEFAULT 0,
    obligated numeric(15,2) DEFAULT 0,
    disbursed numeric(15,2) DEFAULT 0,
    balance numeric(15,2) DEFAULT 0,
    remarks text,
    created_by integer,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.budget_allocations OWNER TO postgres;

--
-- TOC entry 233 (class 1259 OID 17017)
-- Name: budget_allocations_allocation_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.budget_allocations_allocation_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.budget_allocations_allocation_id_seq OWNER TO postgres;

--
-- TOC entry 5131 (class 0 OID 0)
-- Dependencies: 233
-- Name: budget_allocations_allocation_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.budget_allocations_allocation_id_seq OWNED BY public.budget_allocations.allocation_id;


--
-- TOC entry 230 (class 1259 OID 16966)
-- Name: budget_breakdown; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.budget_breakdown (
    breakdown_id integer NOT NULL,
    wfp_id integer NOT NULL,
    uacs_id integer,
    approved_budget numeric(18,2) DEFAULT 0,
    realignment_adjustment numeric(18,2) DEFAULT 0,
    adjusted_budget numeric(18,2) DEFAULT 0,
    utilization numeric(18,2) DEFAULT 0,
    balance numeric(18,2) DEFAULT 0
);


ALTER TABLE public.budget_breakdown OWNER TO postgres;

--
-- TOC entry 229 (class 1259 OID 16965)
-- Name: budget_breakdown_breakdown_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.budget_breakdown_breakdown_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.budget_breakdown_breakdown_id_seq OWNER TO postgres;

--
-- TOC entry 5132 (class 0 OID 0)
-- Dependencies: 229
-- Name: budget_breakdown_breakdown_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.budget_breakdown_breakdown_id_seq OWNED BY public.budget_breakdown.breakdown_id;


--
-- TOC entry 240 (class 1259 OID 17171)
-- Name: budget_tracking; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.budget_tracking (
    tracking_id integer NOT NULL,
    allocation_id integer NOT NULL,
    raod_id integer,
    rbud_id integer,
    tracking_status character varying(30) DEFAULT 'Pending'::character varying NOT NULL,
    progress_percentage numeric(5,2) DEFAULT 0.00,
    remarks text,
    tracked_by integer NOT NULL,
    tracking_date timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.budget_tracking OWNER TO postgres;

--
-- TOC entry 239 (class 1259 OID 17170)
-- Name: budget_tracking_tracking_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.budget_tracking_tracking_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.budget_tracking_tracking_id_seq OWNER TO postgres;

--
-- TOC entry 5133 (class 0 OID 0)
-- Dependencies: 239
-- Name: budget_tracking_tracking_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.budget_tracking_tracking_id_seq OWNED BY public.budget_tracking.tracking_id;


--
-- TOC entry 224 (class 1259 OID 16918)
-- Name: fund_codes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.fund_codes (
    fund_code_id integer NOT NULL,
    fund_code character varying(30) NOT NULL,
    campus character varying(150) NOT NULL,
    responsibility_center character varying(255),
    wfp_source character varying(255),
    wfp_source_code character varying(100)
);


ALTER TABLE public.fund_codes OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 16917)
-- Name: fund_codes_fund_code_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.fund_codes_fund_code_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.fund_codes_fund_code_id_seq OWNER TO postgres;

--
-- TOC entry 5134 (class 0 OID 0)
-- Dependencies: 223
-- Name: fund_codes_fund_code_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.fund_codes_fund_code_id_seq OWNED BY public.fund_codes.fund_code_id;


--
-- TOC entry 232 (class 1259 OID 17001)
-- Name: fund_sources; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.fund_sources (
    fund_id integer NOT NULL,
    fund_code character varying(20) NOT NULL,
    fund_name character varying(255) NOT NULL,
    description text,
    status character varying(20) DEFAULT 'Active'::character varying,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.fund_sources OWNER TO postgres;

--
-- TOC entry 231 (class 1259 OID 17000)
-- Name: fund_sources_fund_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.fund_sources_fund_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.fund_sources_fund_id_seq OWNER TO postgres;

--
-- TOC entry 5135 (class 0 OID 0)
-- Dependencies: 231
-- Name: fund_sources_fund_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.fund_sources_fund_id_seq OWNED BY public.fund_sources.fund_id;


--
-- TOC entry 236 (class 1259 OID 17067)
-- Name: raod_entries; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.raod_entries (
    raod_id integer NOT NULL,
    allocation_id integer NOT NULL,
    transaction_date date NOT NULL,
    reference_no character varying(100),
    particulars text NOT NULL,
    obligation_amount numeric(15,2) DEFAULT 0,
    disbursement_amount numeric(15,2) DEFAULT 0,
    remarks text,
    created_by integer,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.raod_entries OWNER TO postgres;

--
-- TOC entry 235 (class 1259 OID 17066)
-- Name: raod_entries_raod_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.raod_entries_raod_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.raod_entries_raod_id_seq OWNER TO postgres;

--
-- TOC entry 5136 (class 0 OID 0)
-- Dependencies: 235
-- Name: raod_entries_raod_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.raod_entries_raod_id_seq OWNED BY public.raod_entries.raod_id;


--
-- TOC entry 238 (class 1259 OID 17094)
-- Name: rbud_entries; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.rbud_entries (
    rbud_id integer NOT NULL,
    allocation_id integer NOT NULL,
    transaction_date date NOT NULL,
    reference_no character varying(100),
    particulars text NOT NULL,
    utilization_amount numeric(15,2) DEFAULT 0,
    disbursement_amount numeric(15,2) DEFAULT 0,
    remarks text,
    created_by integer,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.rbud_entries OWNER TO postgres;

--
-- TOC entry 237 (class 1259 OID 17093)
-- Name: rbud_entries_rbud_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.rbud_entries_rbud_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.rbud_entries_rbud_id_seq OWNER TO postgres;

--
-- TOC entry 5137 (class 0 OID 0)
-- Dependencies: 237
-- Name: rbud_entries_rbud_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.rbud_entries_rbud_id_seq OWNED BY public.rbud_entries.rbud_id;


--
-- TOC entry 220 (class 1259 OID 16880)
-- Name: roles; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.roles (
    role_id integer NOT NULL,
    role_name character varying(50) NOT NULL,
    description text
);


ALTER TABLE public.roles OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 16879)
-- Name: roles_role_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.roles_role_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.roles_role_id_seq OWNER TO postgres;

--
-- TOC entry 5138 (class 0 OID 0)
-- Dependencies: 219
-- Name: roles_role_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.roles_role_id_seq OWNED BY public.roles.role_id;


--
-- TOC entry 226 (class 1259 OID 16932)
-- Name: uacs_codes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.uacs_codes (
    uacs_id integer NOT NULL,
    uacs_code character varying(50) NOT NULL,
    old_uacs_code character varying(50),
    accounts_title character varying(255) NOT NULL
);


ALTER TABLE public.uacs_codes OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 16931)
-- Name: uacs_codes_uacs_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.uacs_codes_uacs_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.uacs_codes_uacs_id_seq OWNER TO postgres;

--
-- TOC entry 5139 (class 0 OID 0)
-- Dependencies: 225
-- Name: uacs_codes_uacs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.uacs_codes_uacs_id_seq OWNED BY public.uacs_codes.uacs_id;


--
-- TOC entry 222 (class 1259 OID 16893)
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    user_id integer NOT NULL,
    first_name character varying(100) NOT NULL,
    middle_name character varying(100),
    last_name character varying(100) NOT NULL,
    username character varying(50) NOT NULL,
    password character varying(255) NOT NULL,
    status character varying(20) DEFAULT 'Active'::character varying NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    email character varying(255) NOT NULL,
    role character varying(50) NOT NULL,
    CONSTRAINT chk_users_role CHECK (((role)::text = ANY ((ARRAY['Administrator'::character varying, 'Budget Officer'::character varying, 'Accounting Officer'::character varying])::text[]))),
    CONSTRAINT chk_users_status CHECK (((status)::text = ANY ((ARRAY['Active'::character varying, 'Inactive'::character varying])::text[])))
);


ALTER TABLE public.users OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 16892)
-- Name: users_user_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.users_user_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_user_id_seq OWNER TO postgres;

--
-- TOC entry 5140 (class 0 OID 0)
-- Dependencies: 221
-- Name: users_user_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.users_user_id_seq OWNED BY public.users.user_id;


--
-- TOC entry 228 (class 1259 OID 16945)
-- Name: work_financial_plan; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.work_financial_plan (
    wfp_id integer NOT NULL,
    fund_cluster character varying(50),
    fund_code_id integer,
    description text NOT NULL,
    source_code character varying(100),
    beginning_balance numeric(18,2) DEFAULT 0,
    utilization numeric(18,2) DEFAULT 0,
    unutilized_balance numeric(18,2) DEFAULT 0,
    year_1 numeric(18,2) DEFAULT 0,
    year_2 numeric(18,2) DEFAULT 0
);


ALTER TABLE public.work_financial_plan OWNER TO postgres;

--
-- TOC entry 227 (class 1259 OID 16944)
-- Name: work_financial_plan_wfp_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.work_financial_plan_wfp_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.work_financial_plan_wfp_id_seq OWNER TO postgres;

--
-- TOC entry 5141 (class 0 OID 0)
-- Dependencies: 227
-- Name: work_financial_plan_wfp_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.work_financial_plan_wfp_id_seq OWNED BY public.work_financial_plan.wfp_id;


--
-- TOC entry 4882 (class 2604 OID 17021)
-- Name: budget_allocations allocation_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budget_allocations ALTER COLUMN allocation_id SET DEFAULT nextval('public.budget_allocations_allocation_id_seq'::regclass);


--
-- TOC entry 4872 (class 2604 OID 16969)
-- Name: budget_breakdown breakdown_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budget_breakdown ALTER COLUMN breakdown_id SET DEFAULT nextval('public.budget_breakdown_breakdown_id_seq'::regclass);


--
-- TOC entry 4900 (class 2604 OID 17174)
-- Name: budget_tracking tracking_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budget_tracking ALTER COLUMN tracking_id SET DEFAULT nextval('public.budget_tracking_tracking_id_seq'::regclass);


--
-- TOC entry 4864 (class 2604 OID 16921)
-- Name: fund_codes fund_code_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.fund_codes ALTER COLUMN fund_code_id SET DEFAULT nextval('public.fund_codes_fund_code_id_seq'::regclass);


--
-- TOC entry 4878 (class 2604 OID 17004)
-- Name: fund_sources fund_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.fund_sources ALTER COLUMN fund_id SET DEFAULT nextval('public.fund_sources_fund_id_seq'::regclass);


--
-- TOC entry 4890 (class 2604 OID 17070)
-- Name: raod_entries raod_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.raod_entries ALTER COLUMN raod_id SET DEFAULT nextval('public.raod_entries_raod_id_seq'::regclass);


--
-- TOC entry 4895 (class 2604 OID 17097)
-- Name: rbud_entries rbud_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.rbud_entries ALTER COLUMN rbud_id SET DEFAULT nextval('public.rbud_entries_rbud_id_seq'::regclass);


--
-- TOC entry 4859 (class 2604 OID 16883)
-- Name: roles role_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.roles ALTER COLUMN role_id SET DEFAULT nextval('public.roles_role_id_seq'::regclass);


--
-- TOC entry 4865 (class 2604 OID 16935)
-- Name: uacs_codes uacs_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.uacs_codes ALTER COLUMN uacs_id SET DEFAULT nextval('public.uacs_codes_uacs_id_seq'::regclass);


--
-- TOC entry 4860 (class 2604 OID 16896)
-- Name: users user_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users ALTER COLUMN user_id SET DEFAULT nextval('public.users_user_id_seq'::regclass);


--
-- TOC entry 4866 (class 2604 OID 16948)
-- Name: work_financial_plan wfp_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.work_financial_plan ALTER COLUMN wfp_id SET DEFAULT nextval('public.work_financial_plan_wfp_id_seq'::regclass);


--
-- TOC entry 5119 (class 0 OID 17018)
-- Dependencies: 234
-- Data for Name: budget_allocations; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.budget_allocations (allocation_id, fund_id, fiscal_year, office_name, uacs_code, account_name, appropriation, allotment, obligated, disbursed, balance, remarks, created_by, created_at, updated_at) FROM stdin;
\.


--
-- TOC entry 5115 (class 0 OID 16966)
-- Dependencies: 230
-- Data for Name: budget_breakdown; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.budget_breakdown (breakdown_id, wfp_id, uacs_id, approved_budget, realignment_adjustment, adjusted_budget, utilization, balance) FROM stdin;
\.


--
-- TOC entry 5125 (class 0 OID 17171)
-- Dependencies: 240
-- Data for Name: budget_tracking; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.budget_tracking (tracking_id, allocation_id, raod_id, rbud_id, tracking_status, progress_percentage, remarks, tracked_by, tracking_date, created_at, updated_at) FROM stdin;
\.


--
-- TOC entry 5109 (class 0 OID 16918)
-- Dependencies: 224
-- Data for Name: fund_codes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.fund_codes (fund_code_id, fund_code, campus, responsibility_center, wfp_source, wfp_source_code) FROM stdin;
\.


--
-- TOC entry 5117 (class 0 OID 17001)
-- Dependencies: 232
-- Data for Name: fund_sources; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.fund_sources (fund_id, fund_code, fund_name, description, status, created_at, updated_at) FROM stdin;
1	101	General Fund	\N	Active	2026-07-29 02:00:48.418688	2026-07-29 02:00:48.418688
2	161	Revolving Fund	\N	Active	2026-07-29 02:00:48.418688	2026-07-29 02:00:48.418688
3	164	Trust Fund	\N	Active	2026-07-29 02:00:48.418688	2026-07-29 02:00:48.418688
\.


--
-- TOC entry 5121 (class 0 OID 17067)
-- Dependencies: 236
-- Data for Name: raod_entries; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.raod_entries (raod_id, allocation_id, transaction_date, reference_no, particulars, obligation_amount, disbursement_amount, remarks, created_by, created_at, updated_at) FROM stdin;
\.


--
-- TOC entry 5123 (class 0 OID 17094)
-- Dependencies: 238
-- Data for Name: rbud_entries; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.rbud_entries (rbud_id, allocation_id, transaction_date, reference_no, particulars, utilization_amount, disbursement_amount, remarks, created_by, created_at, updated_at) FROM stdin;
\.


--
-- TOC entry 5105 (class 0 OID 16880)
-- Dependencies: 220
-- Data for Name: roles; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.roles (role_id, role_name, description) FROM stdin;
\.


--
-- TOC entry 5111 (class 0 OID 16932)
-- Dependencies: 226
-- Data for Name: uacs_codes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.uacs_codes (uacs_id, uacs_code, old_uacs_code, accounts_title) FROM stdin;
\.


--
-- TOC entry 5107 (class 0 OID 16893)
-- Dependencies: 222
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (user_id, first_name, middle_name, last_name, username, password, status, created_at, updated_at, email, role) FROM stdin;
1	System		Administrator	admin	$2b$10$5VvR3wGnhd//PkPUc71wgOa9duirguM65SWEeXsjr2MYzEnHlHaCe	Active	2026-07-30 11:09:37.944777	2026-07-30 11:09:37.944777	admin@budgetsystem.com	Administrator
\.


--
-- TOC entry 5113 (class 0 OID 16945)
-- Dependencies: 228
-- Data for Name: work_financial_plan; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.work_financial_plan (wfp_id, fund_cluster, fund_code_id, description, source_code, beginning_balance, utilization, unutilized_balance, year_1, year_2) FROM stdin;
\.


--
-- TOC entry 5142 (class 0 OID 0)
-- Dependencies: 233
-- Name: budget_allocations_allocation_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.budget_allocations_allocation_id_seq', 1, false);


--
-- TOC entry 5143 (class 0 OID 0)
-- Dependencies: 229
-- Name: budget_breakdown_breakdown_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.budget_breakdown_breakdown_id_seq', 1, false);


--
-- TOC entry 5144 (class 0 OID 0)
-- Dependencies: 239
-- Name: budget_tracking_tracking_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.budget_tracking_tracking_id_seq', 1, false);


--
-- TOC entry 5145 (class 0 OID 0)
-- Dependencies: 223
-- Name: fund_codes_fund_code_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.fund_codes_fund_code_id_seq', 1, false);


--
-- TOC entry 5146 (class 0 OID 0)
-- Dependencies: 231
-- Name: fund_sources_fund_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.fund_sources_fund_id_seq', 3, true);


--
-- TOC entry 5147 (class 0 OID 0)
-- Dependencies: 235
-- Name: raod_entries_raod_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.raod_entries_raod_id_seq', 1, false);


--
-- TOC entry 5148 (class 0 OID 0)
-- Dependencies: 237
-- Name: rbud_entries_rbud_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.rbud_entries_rbud_id_seq', 1, false);


--
-- TOC entry 5149 (class 0 OID 0)
-- Dependencies: 219
-- Name: roles_role_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.roles_role_id_seq', 1, false);


--
-- TOC entry 5150 (class 0 OID 0)
-- Dependencies: 225
-- Name: uacs_codes_uacs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.uacs_codes_uacs_id_seq', 1, false);


--
-- TOC entry 5151 (class 0 OID 0)
-- Dependencies: 221
-- Name: users_user_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_user_id_seq', 1, true);


--
-- TOC entry 5152 (class 0 OID 0)
-- Dependencies: 227
-- Name: work_financial_plan_wfp_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.work_financial_plan_wfp_id_seq', 1, false);


--
-- TOC entry 4937 (class 2606 OID 17037)
-- Name: budget_allocations budget_allocations_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budget_allocations
    ADD CONSTRAINT budget_allocations_pkey PRIMARY KEY (allocation_id);


--
-- TOC entry 4931 (class 2606 OID 16978)
-- Name: budget_breakdown budget_breakdown_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budget_breakdown
    ADD CONSTRAINT budget_breakdown_pkey PRIMARY KEY (breakdown_id);


--
-- TOC entry 4943 (class 2606 OID 17188)
-- Name: budget_tracking budget_tracking_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budget_tracking
    ADD CONSTRAINT budget_tracking_pkey PRIMARY KEY (tracking_id);


--
-- TOC entry 4921 (class 2606 OID 16930)
-- Name: fund_codes fund_codes_fund_code_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.fund_codes
    ADD CONSTRAINT fund_codes_fund_code_key UNIQUE (fund_code);


--
-- TOC entry 4923 (class 2606 OID 16928)
-- Name: fund_codes fund_codes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.fund_codes
    ADD CONSTRAINT fund_codes_pkey PRIMARY KEY (fund_code_id);


--
-- TOC entry 4933 (class 2606 OID 17016)
-- Name: fund_sources fund_sources_fund_code_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.fund_sources
    ADD CONSTRAINT fund_sources_fund_code_key UNIQUE (fund_code);


--
-- TOC entry 4935 (class 2606 OID 17014)
-- Name: fund_sources fund_sources_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.fund_sources
    ADD CONSTRAINT fund_sources_pkey PRIMARY KEY (fund_id);


--
-- TOC entry 4939 (class 2606 OID 17082)
-- Name: raod_entries raod_entries_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.raod_entries
    ADD CONSTRAINT raod_entries_pkey PRIMARY KEY (raod_id);


--
-- TOC entry 4941 (class 2606 OID 17109)
-- Name: rbud_entries rbud_entries_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.rbud_entries
    ADD CONSTRAINT rbud_entries_pkey PRIMARY KEY (rbud_id);


--
-- TOC entry 4909 (class 2606 OID 16889)
-- Name: roles roles_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.roles
    ADD CONSTRAINT roles_pkey PRIMARY KEY (role_id);


--
-- TOC entry 4911 (class 2606 OID 16891)
-- Name: roles roles_role_name_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.roles
    ADD CONSTRAINT roles_role_name_key UNIQUE (role_name);


--
-- TOC entry 4925 (class 2606 OID 16940)
-- Name: uacs_codes uacs_codes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.uacs_codes
    ADD CONSTRAINT uacs_codes_pkey PRIMARY KEY (uacs_id);


--
-- TOC entry 4927 (class 2606 OID 16942)
-- Name: uacs_codes uacs_codes_uacs_code_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.uacs_codes
    ADD CONSTRAINT uacs_codes_uacs_code_key UNIQUE (uacs_code);


--
-- TOC entry 4913 (class 2606 OID 16998)
-- Name: users users_email_unique; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_unique UNIQUE (email);


--
-- TOC entry 4915 (class 2606 OID 16909)
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (user_id);


--
-- TOC entry 4917 (class 2606 OID 16911)
-- Name: users users_username_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_username_key UNIQUE (username);


--
-- TOC entry 4919 (class 2606 OID 16996)
-- Name: users users_username_unique; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_username_unique UNIQUE (username);


--
-- TOC entry 4929 (class 2606 OID 16959)
-- Name: work_financial_plan work_financial_plan_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.work_financial_plan
    ADD CONSTRAINT work_financial_plan_pkey PRIMARY KEY (wfp_id);


--
-- TOC entry 4947 (class 2606 OID 17043)
-- Name: budget_allocations budget_allocations_created_by_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budget_allocations
    ADD CONSTRAINT budget_allocations_created_by_fkey FOREIGN KEY (created_by) REFERENCES public.users(user_id);


--
-- TOC entry 4948 (class 2606 OID 17038)
-- Name: budget_allocations budget_allocations_fund_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budget_allocations
    ADD CONSTRAINT budget_allocations_fund_id_fkey FOREIGN KEY (fund_id) REFERENCES public.fund_sources(fund_id);


--
-- TOC entry 4945 (class 2606 OID 16984)
-- Name: budget_breakdown fk_breakdown_uacs; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budget_breakdown
    ADD CONSTRAINT fk_breakdown_uacs FOREIGN KEY (uacs_id) REFERENCES public.uacs_codes(uacs_id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- TOC entry 4946 (class 2606 OID 16979)
-- Name: budget_breakdown fk_breakdown_wfp; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budget_breakdown
    ADD CONSTRAINT fk_breakdown_wfp FOREIGN KEY (wfp_id) REFERENCES public.work_financial_plan(wfp_id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- TOC entry 4953 (class 2606 OID 17189)
-- Name: budget_tracking fk_tracking_allocation; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budget_tracking
    ADD CONSTRAINT fk_tracking_allocation FOREIGN KEY (allocation_id) REFERENCES public.budget_allocations(allocation_id) ON DELETE CASCADE;


--
-- TOC entry 4954 (class 2606 OID 17194)
-- Name: budget_tracking fk_tracking_raod; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budget_tracking
    ADD CONSTRAINT fk_tracking_raod FOREIGN KEY (raod_id) REFERENCES public.raod_entries(raod_id) ON DELETE SET NULL;


--
-- TOC entry 4955 (class 2606 OID 17199)
-- Name: budget_tracking fk_tracking_rbud; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budget_tracking
    ADD CONSTRAINT fk_tracking_rbud FOREIGN KEY (rbud_id) REFERENCES public.rbud_entries(rbud_id) ON DELETE SET NULL;


--
-- TOC entry 4956 (class 2606 OID 17204)
-- Name: budget_tracking fk_tracking_user; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budget_tracking
    ADD CONSTRAINT fk_tracking_user FOREIGN KEY (tracked_by) REFERENCES public.users(user_id) ON DELETE RESTRICT;


--
-- TOC entry 4944 (class 2606 OID 16960)
-- Name: work_financial_plan fk_wfp_fundcode; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.work_financial_plan
    ADD CONSTRAINT fk_wfp_fundcode FOREIGN KEY (fund_code_id) REFERENCES public.fund_codes(fund_code_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- TOC entry 4949 (class 2606 OID 17083)
-- Name: raod_entries raod_entries_allocation_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.raod_entries
    ADD CONSTRAINT raod_entries_allocation_id_fkey FOREIGN KEY (allocation_id) REFERENCES public.budget_allocations(allocation_id);


--
-- TOC entry 4950 (class 2606 OID 17088)
-- Name: raod_entries raod_entries_created_by_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.raod_entries
    ADD CONSTRAINT raod_entries_created_by_fkey FOREIGN KEY (created_by) REFERENCES public.users(user_id);


--
-- TOC entry 4951 (class 2606 OID 17110)
-- Name: rbud_entries rbud_entries_allocation_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.rbud_entries
    ADD CONSTRAINT rbud_entries_allocation_id_fkey FOREIGN KEY (allocation_id) REFERENCES public.budget_allocations(allocation_id);


--
-- TOC entry 4952 (class 2606 OID 17115)
-- Name: rbud_entries rbud_entries_created_by_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.rbud_entries
    ADD CONSTRAINT rbud_entries_created_by_fkey FOREIGN KEY (created_by) REFERENCES public.users(user_id);


-- Completed on 2026-07-31 00:43:41

--
-- PostgreSQL database dump complete
--

\unrestrict pgOWy0gLER5uryCc02fkHuoqj1tYByhuzMqtsts1cuXwz9VhTvgrvGAbJqBsOqp

