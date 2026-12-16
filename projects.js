/* =====================================================================
   PROJECTS, ORGANIZED BY QUESTION
   ---------------------------------------------------------------------
   To add a question: copy one block in QUESTIONS, give it a new slug
   (used in the URL: index.html#q/<slug>), write the question, and list
   project ids from PROJECTS below.

   overview: a short paragraph on how the projects connect to the
   question, shown above the project cards.
   To hide a question without deleting it: set  hidden: true.
   To mark a question as work in progress: set  wip: true.
   To add a project: add an entry to PROJECTS, then put its id in a
   question's  projects  list. A project can sit under several questions.
   ===================================================================== */

window.QUESTIONS = [
  {
    slug: "does-understanding-fade",
    question: "Does understanding fade?",
    overview: "Forgetting right away suggests we never understood, while forgetting years later feels natural. These projects look for where that line falls. Discussion Prep tests understanding by asking students to defend an argument, Smart Reader helps readers keep what they read through spaced repetition, and Logos decides what an AI agent should remember and what it should let go.",
    projects: ["discussion-prep", "logos", "smart-reader"],
  },
  {
    slug: "says-vs-does",
    question: "What does a system say vs. what does it do?",
    overview: "We often say one thing and do another, and models do too, abandoning stated values when a harmful request is rewritten as a poem. Here, a model trained to look past the poem to the intent beneath it stopped attacks that had worked almost every time. Next, I want to find the music an agent “vibes” to, the kind that makes it lose track of its safety rails, as if it “feels safe” enough to let its guard down.",
    projects: ["jailbreak-defense"],
  },
  {
    slug: "technology-and-thinking",
    question: "How does a technology reshape the way we think?",
    overview: "Writing once changed how people think, and every new tool may do the same, often before we notice. Infinite Discovery tries to shift how students think about their education, from moving through requirements on autopilot to following what genuinely interests them. Agora turned assessment back toward the spoken word, asking students to reason out loud the way oral cultures always have. Can a tool make us more curious and more thoughtful, rather than only more efficient?",
    projects: ["infinite-discovery", "agora"],
  },
  {
    slug: "how-people-see-and-move",
    question: "What can AI reveal about how people see and move?",
    overview: "Some things about people are hard to study directly, like how a child’s sense of a rabbit takes shape or what keeps a driver from roaming far from home. A model we can inspect might help. These projects use AI as a mirror, comparing how a model reads children’s drawings with how children read each other’s, and simulating rideshare drivers to see what limits how far they go.",
    projects: ["drawings", "rideshare-drivers"],
    wip: true, // shown with the "work in progress" look
  },
];

/* Each project:
   title    shown as the heading
   when     short date / context line (optional)
   summary  one paragraph; leave "" to show "Write-up coming soon."
   tags     short labels (optional)
   open     the open question the project leaves you with (optional)
   link     URL for a demo, repo or paper (optional)
   linkLabel  text for that link, e.g. "Try it" (optional)          */
window.PROJECTS = {
  "discussion-prep": {
    title: "Discussion Prep",
    when: "MIT 11.268 & 11.200",
    summary: "A Socratic coach that helps students prepare for class discussion by building arguments from the assigned readings. It identifies the structure of a student's argument and responds with counterarguments grounded in the texts, and a knowledge graph shows how the readings depend on one another.",
    link: "https://aieducation.csail.mit.edu/discussion-prep/library",
    linkLabel: "Try it",
    tags: ["argumentation", "knowledge graphs"],
  },
  "logos": {
    title: "Logos",
    when: "Spring 2025 · agentic memory infrastructure",
    summary: "Agents forget indiscriminately. I built a five-layer memory architecture (graphical models, first-order logic, constraint satisfaction, temporal belief modeling, and MDP-based forgetting) and registered it as a REST API on the Join39 (a39) Agent Store.",
    link: "https://docs.google.com/document/d/1yHRrhXcmu9naFUYWhke0kFiRmIHzW_BT/edit?usp=sharing",
    linkLabel: "Read the project",
    tags: ["agents", "memory"],
  },
  "drawings": {
    title: "Children’s drawings",
    when: "",
    summary: "Children get better at recognizing each other’s drawings as they grow up (Long, Fan, Huey, Chai & Frank, 2024). Where does an AI fall on that path, and can it tell when a child’s drawing is beyond it? Comparing its guesses with children’s across ages might show which parts of seeing develop, and which a model never learns.",
    tags: [],
  },
  "rideshare-drivers": {
    title: "Rideshare drivers",
    when: "",
    summary: "In a random walk, a walker typically ends up only about the square root of n steps from where they began (Pearson, 1905). A rideshare driver’s day looks random, but people are not random walkers. Fatigue, stress, and the mental load of unfamiliar streets may hold drivers back from going farther. I want to build AI simulations of drivers to test which of these limits matters most, inspired by a CSAIL study showing how algorithms could reshape rideshare traffic in New York City (Alonso-Mora, Samaranayake, Wallar, Frazzoli & Rus, 2017).",
    tags: [],
  },
  "jailbreak-defense": {
    title: "In-context jailbreak defense",
    when: "Fall 2025 · NLP final project",
    summary: "Keyword defenses break under stylistic rephrasing. I reproduced the Safety Chain-of-Thought defense (Yang et al. 2025) on a Mistral-7B backbone using 4-bit LoRA and a GPT-4o teacher, cutting attack success on 84 held-out harmful prompts from 98.8% to 0.0% at a 0.997 benign answer rate.",
    open: "Can we jailbreak a system by identifying the vibe of music it responds to, or a signal that jailbreaks it? Maybe we can find the music the AI “vibes” to, and use it to build defenses that hold no matter how a request arrives.",
    link: "https://drive.google.com/file/d/1_GJJqBQaorN3cgAF2srBqpW-YJ9CKasX/view",
    linkLabel: "Read the project",
    tags: ["safety", "fine-tuning"],
  },
  "smart-reader": {
    title: "Smart Reader",
    when: "",
    summary: "A reading platform for readers with disabilities, for whom losing their place on the page can cost more effort than the reading itself. It shows text one word at a time in a fixed position, then helps readers keep what they read with key-point extraction, spaced-repetition flashcards, and hybrid semantic and lexical search over their own library.",
    open: "Forgetting right away suggests I never understood. Forgetting much later feels natural. Somewhere between the two is a line, and I want to know where it falls, and whether a tool that schedules when I remember moves it.",
    link: "https://github.com/cesiam/smart-reader",
    linkLabel: "Code on GitHub",
    tags: ["accessibility", "retrieval"],
  },
  "infinite-discovery": {
    title: "Infinite Discovery",
    when: "",
    summary: "A course exploration tool for MIT students, built with first-generation and low-income students in mind. AI-seeded fingerprints describe what each course teaches, students rewrite them wiki-style, and prerequisite and similar-content graphs with hybrid search help students find courses across departments.",
    link: "https://infinite-discovery.up.railway.app/",
    linkLabel: "Try it",
    tags: ["hybrid search", "knowledge graphs"],
  },
  /* not linked to a question right now */
  "building-bridges": {
    title: "Building Bridges",
    when: "",
    summary: "Teachers practice hard conferences with parents about absences, bullying, accommodations, or cheating. An AI plays the parent, tension shifts with the conversation, and documents like attendance records and referrals surface mid-conference, as they do in real life.",
    open: "Teachers walk in having already heard some version of the parent's reaction. Does that practice carry over to real parents, or teach them to expect the parent the AI was designed to be?",
    tags: ["simulation", "teacher training"],
  },
  "agora": {
    title: "Agora",
    when: "Jan – Jun 2026 · co-founder & technical lead",
    summary: "Oral assessment is hard to run at scale. As sole engineer, I built a multi-agent prototype for K-12 and higher education with five phases (Introduction, Recognition, Retrieval, Interpretation, Evaluation), each a distinct agent with scoped objectives and explicit context passing, plus a rubric engine that turns prose rubrics into criteria agents can check. Top award in the AI for Impact (MAS.664) startup competition.",
    link: "https://github.com/cesiam/Agora",
    linkLabel: "Code on GitHub",
    tags: ["agents", "assessment"],
  },

  /* Earlier project cards from the site. Not linked to a question yet,
     so they don't appear anywhere; kept here so nothing is lost. */
  "forgetting-memory": {
    title: "Forgetting memory",
    summary: "A memory architecture for long-running agents that scores what it has stored and decides what is safe to forget between turns.",
    tags: ["agents", "memory"],
  },
  "grounded-retrieval": {
    title: "Grounded retrieval",
    summary: "A retrieval pipeline that keeps every sentence of an answer tied to the passage it came from, so a claim can be checked at its source.",
    tags: ["RAG", "citations"],
  },
  "rubric-engine": {
    title: "Rubric engine",
    summary: "Turns a rubric written in prose into criteria a machine can check, then grades work against them and explains each score.",
    tags: ["evaluation", "pedagogy"],
  },
};
