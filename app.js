/* ==========================================================================
   SyllabusPro - Application Engine & State Controller
   ========================================================================== */

(function() {
  'use strict';

  // Semester 3 Syllabus Data (Extracted from Asset Images)
  const DEFAULT_COURSES = [
    {
      id: 'sem3-dsa',
      title: 'Data Structures & Algorithms',
      category: 'Computer Science Core',
      color: '#506f8a',
      examDate: '2026-10-15',
      expanded: false,
      modules: [
        {
          id: 'mod-dsa-1',
          title: 'UNIT I: Fundamentals, Linked Lists & Stacks',
          topics: [
            { id: 'top-dsa-1-1', title: 'Introduction: What Is an Algorithm, Characteristics & Problem Solving Fundamentals', status: 'Not Started', priority: 'high', weight: 3, rep: [false, false, false], notes: 'Important Problem Types & Data Structures basic operations.', url: '' },
            { id: 'top-dsa-1-2', title: 'Analysis of Algorithm Efficiency: Asymptotic Notations (O, Ω, Θ), Complexity & Growth of Functions', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: 'Space & Time complexity analysis framework.', url: '' },
            { id: 'top-dsa-1-3', title: 'Linked Lists: Singly, Doubly & Circular Linked Lists, ADT & Operations', status: 'Not Started', priority: 'high', weight: 3, rep: [false, false, false], notes: 'Comparison of Linked Lists with Arrays.', url: '' },
            { id: 'top-dsa-1-4', title: 'Stacks: ADT, Operations, Implementation (Array & Linked List) & Recursion (Factorial, Fibonacci, Tower of Hanoi)', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: 'Applications of Stacks & Recursion vs Iteration.', url: '' }
          ]
        },
        {
          id: 'mod-dsa-2',
          title: 'UNIT II: Queues, Trees, Graphs, Sorting & Searching',
          topics: [
            { id: 'top-dsa-2-1', title: 'Queues: Queue ADT, Operations & Implementation (Array & Linked List)', status: 'Not Started', priority: 'medium', weight: 3, rep: [false, false, false], notes: 'Queue applications & circular queues.', url: '' },
            { id: 'top-dsa-2-2', title: 'Trees: Binary Trees, BSTs, Traversals, Threaded Trees, Expression Trees & AVL Trees', status: 'Not Started', priority: 'high', weight: 5, rep: [false, false, false], notes: 'Properties, Generic N-ary trees, Balanced BSTs.', url: '' },
            { id: 'top-dsa-2-3', title: 'Graph Algorithms: Traversals, Dijkstra Shortest Path, Prim & Kruskal Minimal Spanning Tree', status: 'Not Started', priority: 'high', weight: 5, rep: [false, false, false], notes: 'Graph representations and terminologies.', url: '' },
            { id: 'top-dsa-2-4', title: 'Sorting Algorithms: Bubble, Selection, Insertion, Merge, Quick, Heap & Tree Sort', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: 'Classification of sorting algorithms and efficiency comparison.', url: '' },
            { id: 'top-dsa-2-5', title: 'Searching Algorithms: Linear, Binary & Interpolation Search', status: 'Not Started', priority: 'medium', weight: 3, rep: [false, false, false], notes: 'Comparing basic searching algorithms.', url: '' }
          ]
        }
      ]
    },
    {
      id: 'sem3-la',
      title: 'Linear Algebra',
      category: 'Mathematics',
      color: '#78668b',
      examDate: '2026-10-20',
      expanded: false,
      modules: [
        {
          id: 'mod-la-1',
          title: 'UNIT I: Matrices, Systems of Equations, Fields & Vector Spaces',
          topics: [
            { id: 'top-la-1-1', title: 'Algebra of Matrices: Introduction & Matrix Operations', status: 'Not Started', priority: 'medium', weight: 2, rep: [false, false, false], notes: '', url: '' },
            { id: 'top-la-1-2', title: 'Systems of Linear Equations: Homogeneous & Non-Homogeneous, Echelon Form, Gaussian Elimination & Gauss Jordan', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: 'Triangular form & equivalent systems.', url: '' },
            { id: 'top-la-1-3', title: 'Field: Definition & Examples (Real R, Complex C, Playing with GF(2))', status: 'Not Started', priority: 'medium', weight: 2, rep: [false, false, false], notes: '', url: '' },
            { id: 'top-la-1-4', title: 'Vectors: Representation, Vector Addition, Scalar Multiplication, Dot Product & Cross Product', status: 'Not Started', priority: 'medium', weight: 3, rep: [false, false, false], notes: 'Geometric and algebraic representations.', url: '' },
            { id: 'top-la-1-5', title: 'Vector Spaces: Subspaces, Span, Row/Column Space, Linear Independence, Basis & Dimension', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: '', url: '' }
          ]
        },
        {
          id: 'mod-la-2',
          title: 'UNIT II: Linear Transformations, Inner Products, Determinants & Diagonalization',
          topics: [
            { id: 'top-la-2-1', title: 'Linear Transformations: Kernel, Image, Null Space, Rank-Nullity Theorem & Matrix Representation', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: 'Change of basis & similarity.', url: '' },
            { id: 'top-la-2-2', title: 'Inner Product Spaces & Orthogonality: Orthonormal Sets & Gram-Schmidt Orthogonalization Process', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: '', url: '' },
            { id: 'top-la-2-3', title: 'Determinants: Cofactor Expansion, Properties & Cramer\'s Rule', status: 'Not Started', priority: 'medium', weight: 3, rep: [false, false, false], notes: '', url: '' },
            { id: 'top-la-2-4', title: 'Diagonalization, Eigenvalues & Eigenvectors: Cayley-Hamilton Theorem, Minimal Polynomial & Jordan Canonical Forms', status: 'Not Started', priority: 'high', weight: 5, rep: [false, false, false], notes: 'Characteristic polynomial, derogatory matrices, similarity.', url: '' }
          ]
        }
      ]
    },
    {
      id: 'sem3-lp',
      title: 'Linear Programming & Optimization',
      category: 'Mathematics & OR',
      color: '#a16c39',
      examDate: '2026-10-25',
      expanded: false,
      modules: [
        {
          id: 'mod-lp-1',
          title: 'UNIT I: Linear Programming & Simplex Method',
          topics: [
            { id: 'top-lp-1-1', title: 'Linear Programming: Mathematical Formulation of Maximization & Minimization Problems', status: 'Not Started', priority: 'high', weight: 3, rep: [false, false, false], notes: 'Feasible, basic feasible, and optimal solutions.', url: '' },
            { id: 'top-lp-1-2', title: 'Graphical Method for Two-Variable Problems', status: 'Not Started', priority: 'medium', weight: 2, rep: [false, false, false], notes: '', url: '' },
            { id: 'top-lp-1-3', title: 'Simplex Method & Big M Method for Multi-Variable Problems', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: '', url: '' },
            { id: 'top-lp-1-4', title: 'Duality in LPP: Primal-Dual Relationships & Economic Interpretation of Dual Variables', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: '', url: '' }
          ]
        },
        {
          id: 'mod-lp-2',
          title: 'UNIT II: Transportation & Assignment Problems',
          topics: [
            { id: 'top-lp-2-1', title: 'Transportation Problem: NW Corner Rule, Matrix Minima & Vogel\'s Approximation Method (VAM)', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: 'Mathematical formulation & initial basic feasible solutions.', url: '' },
            { id: 'top-lp-2-2', title: 'MODI Method: Optimality Testing, Improvement Procedures & Unbalanced Variants', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: 'Maximization-type transportation problems.', url: '' },
            { id: 'top-lp-2-3', title: 'Assignment Problem: Hungarian Method & Complete Enumeration', status: 'Not Started', priority: 'high', weight: 3, rep: [false, false, false], notes: 'Unbalanced & maximization-type assignment problems.', url: '' },
            { id: 'top-lp-2-4', title: 'Travelling Salesman Problem (TSP) as a Special Case', status: 'Not Started', priority: 'medium', weight: 3, rep: [false, false, false], notes: '', url: '' }
          ]
        }
      ]
    },
    {
      id: 'sem3-dm',
      title: 'Data Mining & Exploration',
      category: 'Data Science',
      color: '#437662',
      examDate: '2026-11-02',
      expanded: false,
      modules: [
        {
          id: 'mod-dm-1',
          title: 'UNIT I: Introduction, Preprocessing & Frequent Pattern Mining',
          topics: [
            { id: 'top-dm-1-1', title: 'Introduction to Data Mining: Database Evolution, KDD vs Mining, Issues & Social Implications', status: 'Not Started', priority: 'medium', weight: 2, rep: [false, false, false], notes: 'Information Retrieval & Decision Support Systems.', url: '' },
            { id: 'top-dm-1-2', title: 'Data Preprocessing & Exploration: Summarization, Cleaning, Integration, Transformation & Discretization', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: 'Data reduction & Concept Hierarchy Generation.', url: '' },
            { id: 'top-dm-1-3', title: 'Mining Frequent Patterns & Associations: Market Basket Analysis, Apriori Algorithm & Association Rules', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: 'Frequent itemsets, closed itemsets, correlation analysis.', url: '' }
          ]
        },
        {
          id: 'mod-dm-2',
          title: 'UNIT II: Classification, Cluster Analysis & Advanced Data Mining',
          topics: [
            { id: 'top-dm-2-1', title: 'Classification & Prediction: Decision Trees, Bayesian Classification, Backpropagation & Evaluation Metrics', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: 'Holdout, Cross-Validation, Rule-based classification.', url: '' },
            { id: 'top-dm-2-2', title: 'Cluster Analysis: Partitioning (k-means/k-medoids), Hierarchical, Density-Based & High-Dimensional Clustering', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: 'Agglomerative vs Divisive methods, Model-based clustering.', url: '' },
            { id: 'top-dm-2-3', title: 'Graph Mining, Social Network Analysis & Web Data Mining', status: 'Not Started', priority: 'medium', weight: 3, rep: [false, false, false], notes: 'Spatial, Multimedia, Text & Multidimensional Data Objects.', url: '' }
          ]
        }
      ]
    },
    {
      id: 'sem3-dss',
      title: 'Decision Support Systems & Data Warehousing',
      category: 'Information Systems',
      color: '#a45851',
      examDate: '2026-11-10',
      expanded: false,
      modules: [
        {
          id: 'mod-dss-1',
          title: 'UNIT I: Evolution of DSS & Data Warehousing Architecture',
          topics: [
            { id: 'top-dss-1-1', title: 'Evolution of Decision Support Systems: Operational DB vs DSS & Business Intelligence Evolution', status: 'Not Started', priority: 'medium', weight: 3, rep: [false, false, false], notes: 'Strategic Information Systems & failures of past DSS.', url: '' },
            { id: 'top-dss-1-2', title: 'Data Warehousing: Framework, Architecture, Design Approaches & Properties', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: 'Differences between Operational DB Systems & Data Warehouses.', url: '' }
          ]
        },
        {
          id: 'mod-dss-2',
          title: 'UNIT II: DW Processing, Models & Dimensional Modeling',
          topics: [
            { id: 'top-dss-2-1', title: 'Data Warehouse Processing: ETL vs ELT, OLAP Operations (Slice, Dice, Rollup, Pivot) & Metadata', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: 'Characteristics of OLAP, OLTP vs OLAP, Back-end utilities.', url: '' },
            { id: 'top-dss-2-2', title: 'Data Warehouse Models: EDW, Data Mart, Virtual DW & Hybrid DW', status: 'Not Started', priority: 'medium', weight: 3, rep: [false, false, false], notes: 'Data Warehouse vs DataMart comparison.', url: '' },
            { id: 'top-dss-2-3', title: 'Data Warehouse Modeling: Star Schema, Snowflake Schema & Multi-Dimensional Modeling', status: 'Not Started', priority: 'high', weight: 4, rep: [false, false, false], notes: 'Conceptual modeling & Dimensional tables.', url: '' }
          ]
        }
      ]
    },
    {
      id: 'sem3-hindi',
      title: 'Hindi Bhasha Kaushal (हिंदी भाषा कौशल)',
      category: 'Language & Communication',
      color: '#407780',
      examDate: '2026-11-15',
      expanded: false,
      modules: [
        {
          id: 'mod-hindi-1',
          title: 'UNIT I: हिंदी भाषा कौशल के आधार (लेखन एवं वाचन कौशल)',
          topics: [
            { id: 'top-hindi-1-1', title: '1.1 लेखन कौशल का अर्थ एवं स्वरूप, उपयोगिता एवं महत्व', status: 'Not Started', priority: 'medium', weight: 2, rep: [false, false, false], notes: 'मौलिक अभिव्यक्ति में बदलाव एवं पठन शक्ति विकास।', url: '' },
            { id: 'top-hindi-1-2', title: '1.2 लेखन कौशल की विधियाँ एवं विशेषताएँ', status: 'Not Started', priority: 'medium', weight: 2, rep: [false, false, false], notes: '', url: '' },
            { id: 'top-hindi-1-3', title: '1.3 वाचन कौशल का अर्थ, स्वरूप एवं विशेषताएँ', status: 'Not Started', priority: 'medium', weight: 2, rep: [false, false, false], notes: '', url: '' },
            { id: 'top-hindi-1-4', title: '1.4 वाचन कौशल की उपयोगिता एवं विधियाँ', status: 'Not Started', priority: 'medium', weight: 2, rep: [false, false, false], notes: '', url: '' }
          ]
        },
        {
          id: 'mod-hindi-2',
          title: 'UNIT II: हिंदी भाषा कौशल के आधार (भाषण एवं श्रवण कौशल)',
          topics: [
            { id: 'top-hindi-2-1', title: '2.1 भाषण कौशल का अर्थ एवं स्वरूप', status: 'Not Started', priority: 'medium', weight: 2, rep: [false, false, false], notes: 'भाषिक-शक्ति एवं शैलियों का संवर्धन।', url: '' },
            { id: 'top-hindi-2-2', title: '2.2 भाषण कौशल का महत्व एवं उपयोगिता', status: 'Not Started', priority: 'medium', weight: 2, rep: [false, false, false], notes: '', url: '' },
            { id: 'top-hindi-2-3', title: '2.3 भाषण कौशल की विधियाँ एवं विशेषताएँ', status: 'Not Started', priority: 'medium', weight: 2, rep: [false, false, false], notes: '', url: '' },
            { id: 'top-hindi-2-4', title: '2.4 श्रवण कौशल का अर्थ, स्वरूप एवं विशेषताएँ', status: 'Not Started', priority: 'medium', weight: 2, rep: [false, false, false], notes: '', url: '' },
            { id: 'top-hindi-2-5', title: '2.5 श्रवण कौशल का महत्व एवं उपयोगिता', status: 'Not Started', priority: 'medium', weight: 2, rep: [false, false, false], notes: '', url: '' }
          ]
        }
      ]
    }
  ];

  // Application State
  let state = {
    courses: [],
    theme: 'light',
    activeTab: 'all',
    filterCourse: 'all',
    sortBy: 'default',
    searchQuery: ''
  };

  // DOM Elements Initialization
  const DOM = {
    coursesContainer: document.getElementById('courses-container'),
    globalSearch: document.getElementById('global-search'),
    themeToggle: document.getElementById('theme-toggle'),
    themeIcon: document.getElementById('theme-icon'),
    statusTabs: document.getElementById('status-tabs'),
    courseFilterSelect: document.getElementById('course-filter-select'),
    sortSelect: document.getElementById('sort-select'),
    currentDateStr: document.getElementById('current-date-str'),

    // Metric Elements
    statCompletionSub: document.getElementById('stat-completion-sub'),
    statMasteredCount: document.getElementById('stat-mastered-count'),
    statReviewCount: document.getElementById('stat-review-count'),
    statExamCountdown: document.getElementById('stat-exam-countdown'),
    statExamCourse: document.getElementById('stat-exam-course'),
    gaugeFill: document.getElementById('master-gauge-fill'),
    gaugePctText: document.getElementById('gauge-pct-text'),

    // Modals
    courseModal: document.getElementById('course-modal'),
    courseForm: document.getElementById('course-form'),
    openCourseModalBtn: document.getElementById('open-new-course-modal'),
    closeCourseModalBtn: document.getElementById('close-course-modal'),
    cancelCourseModalBtn: document.getElementById('cancel-course-modal'),
    courseModalTitle: document.getElementById('course-modal-title'),
    courseIdInput: document.getElementById('course-id-input'),
    courseTitleInput: document.getElementById('course-title-input'),
    courseCategoryInput: document.getElementById('course-category-input'),
    courseExamDate: document.getElementById('course-exam-date'),
    courseColorInput: document.getElementById('course-color-input'),
    colorSwatches: document.querySelectorAll('.color-swatch'),

    moduleModal: document.getElementById('module-modal'),
    moduleForm: document.getElementById('module-form'),
    closeModuleModalBtn: document.getElementById('close-module-modal'),
    cancelModuleModalBtn: document.getElementById('cancel-module-modal'),
    moduleCourseId: document.getElementById('module-course-id'),
    moduleIdInput: document.getElementById('module-id-input'),
    moduleTitleInput: document.getElementById('module-title-input'),

    topicModal: document.getElementById('topic-modal'),
    topicForm: document.getElementById('topic-form'),
    closeTopicModalBtn: document.getElementById('close-topic-modal'),
    cancelTopicModalBtn: document.getElementById('cancel-topic-modal'),
    topicCourseId: document.getElementById('topic-course-id'),
    topicModuleId: document.getElementById('topic-module-id'),
    topicIdInput: document.getElementById('topic-id-input'),
    topicTitleInput: document.getElementById('topic-title-input'),
    topicStatusInput: document.getElementById('topic-status-input'),
    topicPriorityInput: document.getElementById('topic-priority-input'),
    topicWeightInput: document.getElementById('topic-weight-input'),

    drawerModal: document.getElementById('topic-drawer-modal'),
    closeDrawerModalBtn: document.getElementById('close-drawer-modal'),
    drawerTopicTitle: document.getElementById('drawer-topic-title'),
    drawerTopicPath: document.getElementById('drawer-topic-path'),
    drawerTopicId: document.getElementById('drawer-topic-id'),
    drawerNotesText: document.getElementById('drawer-notes-text'),
    drawerResourceUrl: document.getElementById('drawer-resource-url'),
    saveDrawerNotesBtn: document.getElementById('save-drawer-notes-btn'),
    drawerRepBtns: document.querySelectorAll('.drawer-rep-btn'),

    backupModal: document.getElementById('backup-modal'),
    backupBtn: document.getElementById('backup-btn'),
    closeBackupModalBtn: document.getElementById('close-backup-modal'),
    cancelBackupModalBtn: document.getElementById('cancel-backup-modal'),
    exportJsonBtn: document.getElementById('export-json-btn'),
    importJsonTriggerBtn: document.getElementById('import-json-trigger-btn'),
    importFileInput: document.getElementById('import-file-input'),
    resetDefaultBtn: document.getElementById('reset-default-btn'),

    // Upload Syllabus Elements
    uploadModal: document.getElementById('upload-syllabus-modal'),
    openUploadModalBtn: document.getElementById('open-upload-syllabus-modal'),
    closeUploadModalBtn: document.getElementById('close-upload-modal'),
    cancelUploadModalBtn: document.getElementById('cancel-upload-modal'),
    syllabusDropzone: document.getElementById('syllabus-dropzone'),
    syllabusFileInput: document.getElementById('syllabus-file-input'),
    syllabusCourseTitle: document.getElementById('syllabus-course-title'),
    syllabusTextInput: document.getElementById('syllabus-text-input'),
    parsedPreviewContainer: document.getElementById('parsed-preview-container'),
    parsedPreviewList: document.getElementById('parsed-preview-list'),
    confirmUploadSyllabusBtn: document.getElementById('confirm-upload-syllabus-btn'),

    // Study Hub Elements
    studyHubModal: document.getElementById('study-hub-modal'),
    openStudyHubModalBtn: document.getElementById('open-study-hub-modal'),
    closeStudyHubModalBtn: document.getElementById('close-study-hub-modal'),
    cancelStudyHubModalBtn: document.getElementById('cancel-study-hub-modal'),
    hubCourseTabs: document.getElementById('hub-course-tabs'),

    // Pomodoro & Streak Elements
    pomoModal: document.getElementById('pomodoro-modal'),
    openPomoModalBtn: document.getElementById('open-pomodoro-modal'),
    closePomoModalBtn: document.getElementById('close-pomo-modal'),
    cancelPomoModalBtn: document.getElementById('cancel-pomo-modal'),
    pomoHeaderTime: document.getElementById('pomo-header-time'),
    pomoTimerText: document.getElementById('pomo-timer-text'),
    pomoStatusLabel: document.getElementById('pomo-status-label'),
    pomoClockBox: document.getElementById('pomo-clock-box'),
    pomoSessionsCount: document.getElementById('pomo-sessions-count'),
    pomoModeTabs: document.getElementById('pomo-mode-tabs'),
    pomoStartBtn: document.getElementById('pomo-start-btn'),
    pomoPauseBtn: document.getElementById('pomo-pause-btn'),
    pomoResetBtn: document.getElementById('pomo-reset-btn'),

    streakModal: document.getElementById('streak-modal'),
    streakCardBtn: document.getElementById('streak-card-btn'),
    closeStreakModalBtn: document.getElementById('close-streak-modal'),
    cancelStreakModalBtn: document.getElementById('cancel-streak-modal'),
    statStreakCount: document.getElementById('stat-streak-count'),
    streakModalCount: document.getElementById('streak-modal-count'),
    streakActivityLog: document.getElementById('streak-activity-log'),

    // Data Science Master Program Tile Elements
    toggleAllSyllabiBtn: document.getElementById('toggle-all-syllabi-btn'),
    popoutBtnText: document.getElementById('popout-btn-text'),

    toastContainer: document.getElementById('toast-container'),
    confettiCanvas: document.getElementById('confetti-canvas')
  };

  /* ==========================================================================
     Storage & Persistence
     ========================================================================== */

  function loadState() {
    const saved = localStorage.getItem('syllabusPro_state');
    const version = localStorage.getItem('syllabusPro_v3');
    if (saved && version === 'sem3_v3') {
      try {
        const parsed = JSON.parse(saved);
        state.courses = parsed.courses || DEFAULT_COURSES;
        state.theme = parsed.theme || 'light';
      } catch (e) {
        state.courses = JSON.parse(JSON.stringify(DEFAULT_COURSES));
      }
    } else {
      state.courses = JSON.parse(JSON.stringify(DEFAULT_COURSES));
      localStorage.setItem('syllabusPro_v3', 'sem3_v3');
      localStorage.setItem('syllabusPro_state', JSON.stringify({
        courses: state.courses,
        theme: state.theme || 'light'
      }));
    }
  }

  function saveState() {
    localStorage.setItem('syllabusPro_state', JSON.stringify({
      courses: state.courses,
      theme: state.theme
    }));
    renderApp();
  }

  /* ==========================================================================
     Theme Controller
     ========================================================================== */

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'light') {
      DOM.themeIcon.className = 'fa-solid fa-moon';
    } else {
      DOM.themeIcon.className = 'fa-solid fa-sun';
    }
    localStorage.setItem('syllabusPro_theme', theme);
  }

  function toggleTheme() {
    const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    saveState();
  }

  /* ==========================================================================
     Toast & Notification System
     ========================================================================== */

  function showToast(message, icon = 'fa-circle-check', color = 'var(--accent-blue)') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid ${icon}" style="color: ${color};"></i> <span>${message}</span>`;
    DOM.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }

  /* ==========================================================================
     Confetti Animation Engine
     ========================================================================== */

  function triggerConfetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = DOM.confettiCanvas;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#506f8a', '#437662', '#a16c39', '#78668b', '#a45851', '#407780'];

    for (let i = 0; i < 90; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.7) * 16,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rSpeed: (Math.random() - 0.5) * 10,
        opacity: 1
      });
    }

    let animationFrame;
    function render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35; // gravity
        p.opacity -= 0.012;
        p.rotation += p.rSpeed;

        if (p.opacity > 0) {
          alive = true;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.globalAlpha = Math.max(0, p.opacity);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        }
      });

      if (alive) {
        animationFrame = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        cancelAnimationFrame(animationFrame);
      }
    }

    render();
  }

  /* ==========================================================================
     Analytics Engine
     ========================================================================== */

  function updateMetrics() {
    let totalTopics = 0;
    let masteredCount = 0;
    let reviewCount = 0;
    let inProgressCount = 0;

    let nearestExamCourse = null;
    let minDaysLeft = Infinity;
    const now = new Date();

    state.courses.forEach(course => {
      if (course.examDate) {
        const examDateObj = new Date(course.examDate);
        const diffDays = Math.ceil((examDateObj - now) / (1000 * 60 * 60 * 24));
        if (diffDays >= 0 && diffDays < minDaysLeft) {
          minDaysLeft = diffDays;
          nearestExamCourse = course;
        }
      }

      course.modules.forEach(mod => {
        mod.topics.forEach(top => {
          totalTopics++;
          if (top.status === 'Mastered') masteredCount++;
          if (top.status === 'Needs Review') reviewCount++;
          if (top.status === 'In Progress') inProgressCount++;
        });
      });
    });

    const completionPct = totalTopics > 0 ? Math.round((masteredCount / totalTopics) * 100) : 0;

    DOM.statCompletionSub.textContent = `${masteredCount} of ${totalTopics} topics complete`;
    DOM.statMasteredCount.textContent = `${masteredCount}`;
    DOM.statReviewCount.textContent = reviewCount;

    // Exam Countdown Card
    if (nearestExamCourse) {
      DOM.statExamCountdown.textContent = `${minDaysLeft}d`;
      DOM.statExamCourse.textContent = nearestExamCourse.title;
    } else {
      DOM.statExamCountdown.textContent = '—';
      DOM.statExamCourse.textContent = '';
    }

    // SVG Circular Gauge
    DOM.gaugePctText.textContent = `${completionPct}%`;
    const circumference = 440; // 2 * pi * r (r=70)
    const offset = circumference - (circumference * completionPct) / 100;
    DOM.gaugeFill.style.strokeDashoffset = offset;

  }

  /* ==========================================================================
     Render Functions
     ========================================================================== */

  function renderCourseFilterOptions() {
    DOM.courseFilterSelect.innerHTML = '<option value="all">All courses</option>';
    state.courses.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = c.title;
      if (state.filterCourse === c.id) opt.selected = true;
      DOM.courseFilterSelect.appendChild(opt);
    });
  }

  // Keep existing saved courses while translating the original accent palette.
  const legacyColors = {
    '#0071e3': '#506f8a',
    '#30d158': '#437662',
    '#ff9f0a': '#a16c39',
    '#bf5af2': '#78668b',
    '#ff453a': '#a45851',
    '#64d2ff': '#407780',
    '#ff9500': '#a16c39',
    '#ff2d55': '#a45851',
    '#5e5ce6': '#407780',
  };
  function courseAccent(color) {
    return legacyColors[color] || (/^#[0-9a-f]{6}$/i.test(color) ? color : '#506f8a');
  }

  function renderApp() {
    if (!state.courses.some(c => c.id === state.filterCourse)) state.filterCourse = 'all';
    const count = document.getElementById('course-count');
    count.textContent = state.courses.length;
    const filtering = Boolean(state.searchQuery.trim()) || state.activeTab !== 'all';
    DOM.toggleAllSyllabiBtn.hidden = filtering || !state.courses.length;
    const visible = state.courses.filter(c => state.filterCourse === 'all' || state.filterCourse === c.id);
    DOM.popoutBtnText.textContent = visible.every(c => c.expanded) ? 'Collapse all' : 'Expand all';
    DOM.statusTabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === state.activeTab));

    updateMetrics();
    renderCourseFilterOptions();

    DOM.coursesContainer.innerHTML = '';

    const query = state.searchQuery.toLowerCase().trim();
    const activeTab = state.activeTab;
    const courseFilter = state.filterCourse;
    const sortBy = state.sortBy;

    let filteredCourses = state.courses.filter(c => courseFilter === 'all' || c.id === courseFilter);

    if (filteredCourses.length === 0) {
      DOM.coursesContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon"><i class="fa-solid fa-folder-open"></i></div>
          <h3>No Courses Found</h3>
          <p>Click "+ New Course" to add your first syllabus course!</p>
        </div>`;
      return;
    }

    filteredCourses.forEach(course => {
      // Calculate Course Progress
      let courseTotal = 0;
      let courseMastered = 0;
      course.modules.forEach(m => {
        m.topics.forEach(t => {
          courseTotal++;
          if (t.status === 'Mastered') courseMastered++;
        });
      });
      const coursePct = courseTotal > 0 ? Math.round((courseMastered / courseTotal) * 100) : 0;

      // Filter Modules & Topics
      const matchedModules = course.modules.map(mod => {
        let topics = mod.topics.filter(top => {
          const matchesSearch = query === '' || course.title.toLowerCase().includes(query) ||
            top.title.toLowerCase().includes(query) || 
            mod.title.toLowerCase().includes(query) ||
            (top.notes && top.notes.toLowerCase().includes(query));
          const matchesTab = activeTab === 'all' || top.status === activeTab;
          return matchesSearch && matchesTab;
        });

        // Sort topics
        if (sortBy === 'priority') {
          const pOrder = { high: 1, medium: 2, low: 3 };
          topics.sort((a, b) => pOrder[a.priority] - pOrder[b.priority]);
        } else if (sortBy === 'status') {
          topics.sort((a, b) => a.status.localeCompare(b.status));
        } else if (sortBy === 'name') {
          topics.sort((a, b) => a.title.localeCompare(b.title));
        }

        return { ...mod, filteredTopics: topics };
      }).filter(m => m.filteredTopics.length > 0 || !filtering);
      if (filtering && !matchedModules.length) return;

      const isExpanded = course.expanded || query !== '' || activeTab !== 'all';

      // Build Course Card Markup
      const courseCard = document.createElement('div');
      courseCard.className = `course-card ${isExpanded ? 'expanded' : ''}`;
      courseCard.setAttribute('data-course-id', course.id);

      courseCard.style.setProperty('--course', courseAccent(course.color));
      courseCard.innerHTML = `
        <div class="course-header" data-action="toggle-course">
          <div class="course-header-left">
            <div class="course-color-pill"><i class="fa-solid fa-book-open"></i></div>
            <div class="course-title-group">
              <span class="course-category">${course.category || 'General'}</span>
              <h2 class="course-name">${course.title}</h2>
            </div>
          </div>

          <div class="course-header-right">
            <div class="course-progress-mini">
              <div class="progress-text">${courseMastered} / ${courseTotal} topics · ${coursePct}%</div>
              <div class="progress-bar-bg">
                <div class="progress-bar-fill" style="width: ${coursePct}%; "></div>
              </div>
            </div>

            <button class="btn-icon-sm" data-action="edit-course" title="Edit Course">
              <i class="fa-solid fa-pen"></i>
            </button>
            <button class="btn-icon-sm" data-action="delete-course" title="Delete Course">
              <i class="fa-solid fa-trash" style="color: var(--accent-red);"></i>
            </button>
            
            <button class="expand-chevron" aria-label="Toggle course" aria-expanded="${isExpanded}" ${filtering ? "hidden" : ""}>
              <i class="fa-solid fa-chevron-down"></i>
            </button>
          </div>
        </div>

        <div class="course-body">
          <div class="course-meta-bar">
            <div class="meta-item">
              <i class="fa-regular fa-calendar-check meta-icon"></i>
              <span>Exam Date: ${course.examDate ? new Date(course.examDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : 'Not Scheduled'}</span>
            </div>
            <div class="meta-item">
              <i class="fa-solid fa-layer-group meta-icon"></i>
              <span>${course.modules.length} Modules</span>
            </div>
            <button class="btn btn-secondary" style="height: 30px; font-size: 0.78rem;" data-action="open-course-resources" data-course-id="${course.id}">
              <i class="fa-solid fa-graduation-cap" style="color: var(--accent-blue);"></i> Playlists & Notes
            </button>
            <button class="btn btn-secondary" style="height: 30px; font-size: 0.78rem;" data-action="add-module">
              <i class="fa-solid fa-plus"></i> Add Module
            </button>
          </div>

          <div class="module-list">
            ${matchedModules.map(mod => `
              <div class="module-box" data-module-id="${mod.id}">
                <div class="module-header">
                  <div class="module-title-group">
                    <span class="module-badge">Module</span>
                    <h3 class="module-title">${mod.title}</h3>
                  </div>
                  <div class="module-actions">
                    <button class="btn btn-secondary" style="height: 28px; font-size: 0.75rem;" data-action="add-topic">
                      <i class="fa-solid fa-plus"></i> Add Topic
                    </button>
                    <button class="btn-icon-sm" title="Edit module" data-action="edit-module"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn-icon-sm" title="Delete module" data-action="delete-module"><i class="fa-solid fa-trash" style="color: var(--accent-red);"></i></button>
                  </div>
                </div>

                <div class="topic-list">
                  ${mod.filteredTopics.length > 0 ? mod.filteredTopics.map(top => renderTopicRow(top)).join('') : `
                    <div style="font-size: 0.82rem; color: var(--text-muted); padding: 8px 0;">No topics matching filter.</div>
                  `}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      DOM.coursesContainer.appendChild(courseCard);
    });
    count.textContent = DOM.coursesContainer.childElementCount;
    if (!DOM.coursesContainer.childElementCount) {
      DOM.coursesContainer.innerHTML = `<div class="empty-state" role="status">
        <h3>No matching topics</h3><button class="btn btn-secondary">Clear filters</button>
      </div>`;
      DOM.coursesContainer.querySelector('button').onclick = () => {
        DOM.globalSearch.value = state.searchQuery = '';
        state.filterCourse = 'all';
        DOM.statusTabs.querySelector('[data-tab="all"]').click();
      };
    }
  }

  function renderTopicRow(top) {
    const isCompleted = top.status === 'Mastered';
    const rep = top.rep || [false, false, false];

    return `
      <div class="topic-row ${isCompleted ? 'completed' : ''}" data-topic-id="${top.id}">
        <div class="topic-left">
          <button class="status-pill" data-status="${top.status}" data-action="cycle-status" title="Click to cycle status">
            <i class="fa-solid ${getStatusIcon(top.status)}"></i> ${top.status}
          </button>
          
          <span class="priority-tag ${top.priority || 'medium'}">${top.priority || 'med'}</span>
          <span class="topic-title-text" data-action="open-drawer" title="Click to view notes">${top.title}</span>
        </div>

        <div class="topic-right">
          <!-- Spaced Repetition Dots -->
          <div class="spaced-rep-tracker" title="Spaced Repetition (1st, 2nd, 3rd review)">
            <button aria-label="Review day 1" aria-pressed="${!!rep[0]}" class="rep-dot ${rep[0] ? 'checked' : ''}" data-action="toggle-rep" data-rep-idx="0"></button>
            <button aria-label="Review day 3" aria-pressed="${!!rep[1]}" class="rep-dot ${rep[1] ? 'checked' : ''}" data-action="toggle-rep" data-rep-idx="1"></button>
            <button aria-label="Review day 7" aria-pressed="${!!rep[2]}" class="rep-dot ${rep[2] ? 'checked' : ''}" data-action="toggle-rep" data-rep-idx="2"></button>
          </div>

          <span class="topic-weight"><i class="fa-regular fa-clock"></i> ${top.weight || 2}h</span>

          <button class="btn-icon-sm" data-action="open-drawer" title="View / Edit Notes">
            <i class="fa-solid fa-notes-medical" style="${top.notes ? 'color: var(--accent-blue);' : ''}"></i>
          </button>
          <button class="btn-icon-sm" data-action="edit-topic" title="Edit Topic"><i class="fa-solid fa-pen"></i></button>
          <button class="btn-icon-sm" data-action="delete-topic" title="Delete Topic"><i class="fa-solid fa-trash" style="color: var(--accent-red);"></i></button>
        </div>
      </div>
    `;
  }

  function getStatusIcon(status) {
    switch (status) {
      case 'Mastered': return 'fa-circle-check';
      case 'In Progress': return 'fa-spinner';
      case 'Needs Review': return 'fa-rotate-left';
      default: return 'fa-circle';
    }
  }

  /* ==========================================================================
     Event Handlers & Interactivity
     ========================================================================== */

  // Global Container Event Delegation
  DOM.coursesContainer.addEventListener('click', function(e) {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;

    const action = btn.getAttribute('data-action');
    const courseCard = btn.closest('.course-card');
    const moduleBox = btn.closest('.module-box');
    const topicRow = btn.closest('.topic-row');

    const courseId = courseCard ? courseCard.getAttribute('data-course-id') : null;
    const moduleId = moduleBox ? moduleBox.getAttribute('data-module-id') : null;
    const topicId = topicRow ? topicRow.getAttribute('data-topic-id') : null;

    if (action === 'toggle-course') {
      if (state.searchQuery.trim() || state.activeTab !== 'all') return;
      const course = state.courses.find(c => c.id === courseId);
      if (course) {
        course.expanded = !course.expanded;
        saveState();
      }
    } else if (action === 'edit-course') {
      e.stopPropagation();
      openCourseModal(courseId);
    } else if (action === 'delete-course') {
      e.stopPropagation();
      if (confirm('Are you sure you want to delete this course?')) {
        state.courses = state.courses.filter(c => c.id !== courseId);
        saveState();
        showToast('Course deleted', 'fa-trash', 'var(--accent-red)');
      }
    } else if (action === 'open-course-resources') {
      openStudyHubModal(courseId);
    } else if (action === 'add-module') {
      openModuleModal(courseId);
    } else if (action === 'edit-module') {
      openModuleModal(courseId, moduleId);
    } else if (action === 'delete-module') {
      if (confirm('Delete this module?')) {
        const course = state.courses.find(c => c.id === courseId);
        if (course) {
          course.modules = course.modules.filter(m => m.id !== moduleId);
          saveState();
          showToast('Module deleted');
        }
      }
    } else if (action === 'add-topic') {
      openTopicModal(courseId, moduleId);
    } else if (action === 'edit-topic') {
      openTopicModal(courseId, moduleId, topicId);
    } else if (action === 'delete-topic') {
      const course = state.courses.find(c => c.id === courseId);
      if (course) {
        const mod = course.modules.find(m => m.id === moduleId);
        if (mod) {
          mod.topics = mod.topics.filter(t => t.id !== topicId);
          saveState();
          showToast('Topic deleted');
        }
      }
    } else if (action === 'cycle-status') {
      cycleTopicStatus(courseId, moduleId, topicId);
    } else if (action === 'toggle-rep') {
      const idx = parseInt(btn.getAttribute('data-rep-idx'), 10);
      toggleTopicRepetition(courseId, moduleId, topicId, idx);
    } else if (action === 'open-drawer') {
      openTopicDrawer(courseId, moduleId, topicId);
    }
  });

  function cycleTopicStatus(courseId, moduleId, topicId) {
    const statuses = ['Not Started', 'In Progress', 'Needs Review', 'Mastered'];
    state.courses.forEach(c => {
      if (c.id === courseId) {
        c.modules.forEach(m => {
          if (m.id === moduleId) {
            const topic = m.topics.find(t => t.id === topicId);
            if (topic) {
              const curIdx = statuses.indexOf(topic.status);
              const nextStatus = statuses[(curIdx + 1) % statuses.length];
              topic.status = nextStatus;
              
              if (nextStatus === 'Mastered') {
                triggerConfetti();
                showToast(`🎉 "${topic.title}" Mastered!`, 'fa-trophy', 'var(--accent-green)');
                recordActivity(`Mastered topic: ${topic.title}`);
              } else {
                showToast(`Status updated to ${nextStatus}`);
              }
              saveState();
            }
          }
        });
      }
    });
  }

  function toggleTopicRepetition(courseId, moduleId, topicId, idx) {
    state.courses.forEach(c => {
      if (c.id === courseId) {
        c.modules.forEach(m => {
          if (m.id === moduleId) {
            const topic = m.topics.find(t => t.id === topicId);
            if (topic) {
              if (!topic.rep) topic.rep = [false, false, false];
              topic.rep[idx] = !topic.rep[idx];
              saveState();
              showToast(`Revision ${idx + 1} updated`);
            }
          }
        });
      }
    });
  }

  /* ==========================================================================
     Modal Controllers
     ========================================================================== */

  // Course Modal
  function openCourseModal(courseId = null) {
    DOM.courseForm.reset();
    if (courseId) {
      const course = state.courses.find(c => c.id === courseId);
      if (course) {
        DOM.courseModalTitle.textContent = 'Edit Course';
        DOM.courseIdInput.value = course.id;
        DOM.courseTitleInput.value = course.title;
        DOM.courseCategoryInput.value = course.category || '';
        DOM.courseExamDate.value = course.examDate || '';
        DOM.courseColorInput.value = courseAccent(course.color);
      }
    } else {
      DOM.courseModalTitle.textContent = 'Create New Course';
      DOM.courseIdInput.value = '';
    }
    DOM.colorSwatches.forEach((s, i) => {
      s.setAttribute('aria-label', ['Slate', 'Forest', 'Ochre', 'Plum', 'Clay', 'Teal'][i]);
      s.classList.toggle('active', s.dataset.color === DOM.courseColorInput.value);
    });
    DOM.courseModal.classList.add('active');
  }

  DOM.openCourseModalBtn.addEventListener('click', () => openCourseModal());
  DOM.closeCourseModalBtn.addEventListener('click', () => DOM.courseModal.classList.remove('active'));
  DOM.cancelCourseModalBtn.addEventListener('click', () => DOM.courseModal.classList.remove('active'));

  DOM.colorSwatches.forEach(swatch => {
    swatch.addEventListener('click', function() {
      DOM.colorSwatches.forEach(s => s.classList.remove('active'));
      this.classList.add('active');
      DOM.courseColorInput.value = this.getAttribute('data-color');
    });
  });

  DOM.courseForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const id = DOM.courseIdInput.value;
    const title = DOM.courseTitleInput.value.trim();
    const category = DOM.courseCategoryInput.value.trim();
    const examDate = DOM.courseExamDate.value;
    const color = DOM.courseColorInput.value;

    if (id) {
      const course = state.courses.find(c => c.id === id);
      if (course) {
        course.title = title;
        course.category = category;
        course.examDate = examDate;
        course.color = color;
      }
    } else {
      state.courses.push({
        id: 'course-' + Date.now(),
        title,
        category,
        examDate,
        color,
        expanded: true,
        modules: []
      });
    }

    DOM.courseModal.classList.remove('active');
    saveState();
    showToast(id ? 'Course updated' : 'New Course created!');
  });

  // Module Modal
  function openModuleModal(courseId, moduleId = null) {
    DOM.moduleForm.reset();
    DOM.moduleCourseId.value = courseId;
    DOM.moduleIdInput.value = moduleId || '';

    if (moduleId) {
      const course = state.courses.find(c => c.id === courseId);
      if (course) {
        const mod = course.modules.find(m => m.id === moduleId);
        if (mod) DOM.moduleTitleInput.value = mod.title;
      }
    }
    DOM.moduleModal.classList.add('active');
  }

  DOM.closeModuleModalBtn.addEventListener('click', () => DOM.moduleModal.classList.remove('active'));
  DOM.cancelModuleModalBtn.addEventListener('click', () => DOM.moduleModal.classList.remove('active'));

  DOM.moduleForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const courseId = DOM.moduleCourseId.value;
    const moduleId = DOM.moduleIdInput.value;
    const title = DOM.moduleTitleInput.value.trim();

    const course = state.courses.find(c => c.id === courseId);
    if (course) {
      if (moduleId) {
        const mod = course.modules.find(m => m.id === moduleId);
        if (mod) mod.title = title;
      } else {
        course.modules.push({
          id: 'mod-' + Date.now(),
          title,
          topics: []
        });
      }
    }

    DOM.moduleModal.classList.remove('active');
    saveState();
    showToast('Module saved');
  });

  // Topic Modal
  function openTopicModal(courseId, moduleId, topicId = null) {
    DOM.topicForm.reset();
    DOM.topicCourseId.value = courseId;
    DOM.topicModuleId.value = moduleId;
    DOM.topicIdInput.value = topicId || '';

    if (topicId) {
      const course = state.courses.find(c => c.id === courseId);
      if (course) {
        const mod = course.modules.find(m => m.id === moduleId);
        if (mod) {
          const top = mod.topics.find(t => t.id === topicId);
          if (top) {
            DOM.topicTitleInput.value = top.title;
            DOM.topicStatusInput.value = top.status;
            DOM.topicPriorityInput.value = top.priority || 'medium';
            DOM.topicWeightInput.value = top.weight || 2;
          }
        }
      }
    }
    DOM.topicModal.classList.add('active');
  }

  DOM.closeTopicModalBtn.addEventListener('click', () => DOM.topicModal.classList.remove('active'));
  DOM.cancelTopicModalBtn.addEventListener('click', () => DOM.topicModal.classList.remove('active'));

  DOM.topicForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const courseId = DOM.topicCourseId.value;
    const moduleId = DOM.topicModuleId.value;
    const topicId = DOM.topicIdInput.value;

    const title = DOM.topicTitleInput.value.trim();
    const status = DOM.topicStatusInput.value;
    const priority = DOM.topicPriorityInput.value;
    const weight = parseFloat(DOM.topicWeightInput.value) || 2;

    const course = state.courses.find(c => c.id === courseId);
    if (course) {
      const mod = course.modules.find(m => m.id === moduleId);
      if (mod) {
        if (topicId) {
          const top = mod.topics.find(t => t.id === topicId);
          if (top) {
            top.title = title;
            top.status = status;
            top.priority = priority;
            top.weight = weight;
          }
        } else {
          mod.topics.push({
            id: 'top-' + Date.now(),
            title,
            status,
            priority,
            weight,
            rep: [false, false, false],
            notes: '',
            url: ''
          });
        }
      }
    }

    DOM.topicModal.classList.remove('active');
    saveState();
    showToast('Topic saved');
  });

  // Topic Drawer / Notes Modal
  function openTopicDrawer(courseId, moduleId, topicId) {
    DOM.drawerTopicId.value = JSON.stringify({ courseId, moduleId, topicId });
    const course = state.courses.find(c => c.id === courseId);
    if (course) {
      const mod = course.modules.find(m => m.id === moduleId);
      if (mod) {
        const top = mod.topics.find(t => t.id === topicId);
        if (top) {
          DOM.drawerTopicTitle.textContent = top.title;
          DOM.drawerTopicPath.textContent = `${course.title} • ${mod.title}`;
          DOM.drawerNotesText.value = top.notes || '';
          DOM.drawerResourceUrl.value = top.url || '';

          const rep = top.rep || [false, false, false];
          DOM.drawerRepBtns.forEach((btn, i) => {
            if (rep[i]) {
              btn.className = 'btn btn-primary drawer-rep-btn';
            } else {
              btn.className = 'btn btn-secondary drawer-rep-btn';
            }
          });
        }
      }
    }
    DOM.drawerModal.classList.add('active');
  }

  DOM.closeDrawerModalBtn.addEventListener('click', () => DOM.drawerModal.classList.remove('active'));

  DOM.drawerRepBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const idx = parseInt(this.getAttribute('data-rep'), 10) - 1;
      const ref = JSON.parse(DOM.drawerTopicId.value);
      toggleTopicRepetition(ref.courseId, ref.moduleId, ref.topicId, idx);
      
      const course = state.courses.find(c => c.id === ref.courseId);
      const mod = course ? course.modules.find(m => m.id === ref.moduleId) : null;
      const top = mod ? mod.topics.find(t => t.id === ref.topicId) : null;
      if (top && top.rep[idx]) {
        this.className = 'btn btn-primary drawer-rep-btn';
      } else {
        this.className = 'btn btn-secondary drawer-rep-btn';
      }
    });
  });

  DOM.saveDrawerNotesBtn.addEventListener('click', function() {
    if (!DOM.drawerTopicId.value) return;
    const ref = JSON.parse(DOM.drawerTopicId.value);
    const course = state.courses.find(c => c.id === ref.courseId);
    if (course) {
      const mod = course.modules.find(m => m.id === ref.moduleId);
      if (mod) {
        const top = mod.topics.find(t => t.id === ref.topicId);
        if (top) {
          top.notes = DOM.drawerNotesText.value.trim();
          top.url = DOM.drawerResourceUrl.value.trim();
          saveState();
          showToast('Notes & links saved!');
        }
      }
    }
    DOM.drawerModal.classList.remove('active');
  });

  // Backup & Import/Export Modal
  DOM.backupBtn.addEventListener('click', () => DOM.backupModal.classList.add('active'));
  DOM.closeBackupModalBtn.addEventListener('click', () => DOM.backupModal.classList.remove('active'));
  DOM.cancelBackupModalBtn.addEventListener('click', () => DOM.backupModal.classList.remove('active'));

  DOM.exportJsonBtn.addEventListener('click', function() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state.courses, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `SyllabusPro_Backup_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Backup file downloaded');
  });

  /* ==========================================================================
     Syllabus Uploader & Text Parser Controller
     ========================================================================== */

  function parseSyllabusText(text) {
    const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const modules = [];
    let currentModule = null;

    lines.forEach((line, idx) => {
      const isHeader = /^(UNIT|Unit|MODULE|Module|CHAPTER|Chapter|PART|Part|SECTION|Section)\s*[I|V|X|0-9|:\-\s]/i.test(line) ||
                       (line.endsWith(':') && line.length < 90) ||
                       (/^इकाई\s*[I|V|X|0-9|:\-\s]/i.test(line));

      if (isHeader) {
        currentModule = {
          id: 'mod-up-' + Date.now() + '-' + modules.length,
          title: line.replace(/[:]+$/, ''),
          topics: []
        };
        modules.push(currentModule);
      } else {
        if (!currentModule) {
          currentModule = {
            id: 'mod-up-' + Date.now() + '-0',
            title: 'UNIT I: Extracted Syllabus Topics',
            topics: []
          };
          modules.push(currentModule);
        }
        const cleanTitle = line.replace(/^[\-\*\•\d+\.\s]+/, '').trim();
        if (cleanTitle && cleanTitle.length > 2) {
          currentModule.topics.push({
            id: 'top-up-' + Date.now() + '-' + idx,
            title: cleanTitle,
            status: 'Not Started',
            priority: 'medium',
            weight: 3,
            rep: [false, false, false],
            notes: '',
            url: ''
          });
        }
      }
    });

    return modules.filter(m => m.topics.length > 0);
  }

  function updateParsedPreview() {
    const text = DOM.syllabusTextInput.value.trim();
    if (!text) {
      DOM.parsedPreviewContainer.style.display = 'none';
      return;
    }

    const modules = parseSyllabusText(text);
    if (modules.length === 0) {
      DOM.parsedPreviewContainer.style.display = 'none';
      return;
    }

    let html = '';
    let totalTopics = 0;
    modules.forEach(m => {
      totalTopics += m.topics.length;
      html += `<div style="font-weight: 700; font-size: 0.85rem; color: var(--text-primary); margin-top: 6px;">
        <i class="fa-solid fa-folder-open" style="color: var(--accent-blue);"></i> ${m.title} (${m.topics.length} topics)
      </div>`;
      m.topics.slice(0, 4).forEach(t => {
        html += `<div class="parsed-preview-item"><i class="fa-regular fa-circle-dot" style="font-size: 10px; color: var(--text-muted);"></i> ${t.title}</div>`;
      });
      if (m.topics.length > 4) {
        html += `<div style="font-size: 0.78rem; color: var(--text-muted); padding-left: 16px;">+ ${m.topics.length - 4} more topics...</div>`;
      }
    });

    DOM.parsedPreviewList.innerHTML = html;
    DOM.parsedPreviewContainer.style.display = 'block';
  }

  // Upload Modal Triggers & Controls
  if (DOM.openUploadModalBtn) {
    DOM.openUploadModalBtn.addEventListener('click', function() {
      DOM.syllabusCourseTitle.value = '';
      DOM.syllabusTextInput.value = '';
      DOM.parsedPreviewContainer.style.display = 'none';
      DOM.uploadModal.classList.add('active');
    });
  }

  if (DOM.closeUploadModalBtn) DOM.closeUploadModalBtn.addEventListener('click', () => DOM.uploadModal.classList.remove('active'));
  if (DOM.cancelUploadModalBtn) DOM.cancelUploadModalBtn.addEventListener('click', () => DOM.uploadModal.classList.remove('active'));

  DOM.syllabusDropzone.addEventListener('click', () => DOM.syllabusFileInput.click());

  DOM.syllabusDropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    DOM.syllabusDropzone.classList.add('dragover');
  });

  DOM.syllabusDropzone.addEventListener('dragleave', () => DOM.syllabusDropzone.classList.remove('dragover'));

  DOM.syllabusDropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    DOM.syllabusDropzone.classList.remove('dragover');
    const file = e.dataTransfer.files[0];
    if (file) handleSyllabusFile(file);
  });

  DOM.syllabusFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) handleSyllabusFile(file);
  });

  function handleSyllabusFile(file) {
    if (!DOM.syllabusCourseTitle.value) {
      const fileName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
      DOM.syllabusCourseTitle.value = fileName.charAt(0).toUpperCase() + fileName.slice(1);
    }

    const reader = new FileReader();
    reader.onload = function(evt) {
      const content = evt.target.result;
      if (file.name.endsWith('.json')) {
        try {
          const json = JSON.parse(content);
          if (Array.isArray(json)) {
            state.courses.push(...json);
            saveState();
            DOM.uploadModal.classList.remove('active');
            showToast('JSON Syllabus imported successfully!', 'fa-cloud-arrow-up', 'var(--accent-green)');
            return;
          } else if (json.title && json.modules) {
            state.courses.push(json);
            saveState();
            DOM.uploadModal.classList.remove('active');
            showToast('Course syllabus imported!', 'fa-cloud-arrow-up', 'var(--accent-green)');
            return;
          }
        } catch (e) {}
      }

      DOM.syllabusTextInput.value = content;
      updateParsedPreview();
    };
    reader.readAsText(file);
  }

  DOM.syllabusTextInput.addEventListener('input', updateParsedPreview);

  DOM.confirmUploadSyllabusBtn.addEventListener('click', function() {
    const courseTitle = DOM.syllabusCourseTitle.value.trim() || 'Uploaded Syllabus Course';
    const text = DOM.syllabusTextInput.value.trim();

    if (!text) {
      alert('Please upload a file or paste syllabus text to import topics.');
      return;
    }

    const modules = parseSyllabusText(text);
    if (modules.length === 0) {
      alert('Could not detect topics in text. Please make sure topics are listed line by line.');
      return;
    }

    const colors = ['#506f8a', '#437662', '#a16c39', '#78668b', '#a45851', '#407780', '#407780'];
    const newCourse = {
      id: 'course-up-' + Date.now(),
      title: courseTitle,
      category: 'Uploaded Syllabus',
      color: colors[Math.floor(Math.random() * colors.length)],
      examDate: '',
      expanded: true,
      modules: modules
    };

    state.courses.unshift(newCourse);
    saveState();
    DOM.uploadModal.classList.remove('active');
    triggerConfetti();
    showToast(`"${courseTitle}" syllabus created with ${modules.reduce((a, b) => a + b.topics.length, 0)} topics!`, 'fa-circle-check', 'var(--accent-green)');
  });

  /* ==========================================================================
     Inbuilt Study Hub & Playlists Engine
     ========================================================================== */

  const INBUILT_STUDY_HUB = [
    {
      courseId: 'sem3-dsa',
      courseTitle: 'Data Structures & Algorithms (DSA)',
      color: '#506f8a',
      resources: [
        {
          title: "Jenny's Lectures - Complete DSA Course",
          type: 'YouTube Playlist',
          author: 'Jenny\'s Lectures CS IT',
          url: 'https://www.youtube.com/@JennyslecturesCSIT',
          desc: 'Complete beginner-to-advanced DSA explanation with step-by-step memory diagrams.'
        },
        {
          title: "Striver's A2Z DSA Series & SDE Sheet",
          type: 'YouTube & Web',
          author: 'take U forward',
          url: 'https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/',
          desc: 'Comprehensive interview & problem solving series covering Arrays, Trees, Graphs & DP.'
        },
        {
          title: 'Gate Smashers - Data Structures & Algorithms',
          type: 'YouTube Playlist',
          author: 'Gate Smashers',
          url: 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiEWPqIe11XfjPHz6H--1dff',
          desc: 'Fast, exam-oriented lectures for university & GATE exams.'
        },
        {
          title: 'GeeksforGeeks - DSA Free Learning Portal',
          type: 'Online Notes',
          author: 'GeeksforGeeks',
          url: 'https://www.geeksforgeeks.org/data-structures/',
          desc: 'Detailed code snippets, time complexities, and interactive algorithm animations.'
        }
      ]
    },
    {
      courseId: 'sem3-la',
      courseTitle: 'Linear Algebra',
      color: '#78668b',
      resources: [
        {
          title: '3Blue1Brown - Essence of Linear Algebra',
          type: 'YouTube Playlist',
          author: '3Blue1Brown',
          url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab',
          desc: 'Geometric intuition and animated visual concepts of vectors, matrices, & eigenvectors.'
        },
        {
          title: 'Dr. Gajendra Purohit - Linear Algebra Lectures',
          type: 'YouTube Playlist',
          author: 'Dr. Gajendra Purohit',
          url: 'https://www.youtube.com/@gajendrapurohit',
          desc: 'Step-by-step problem-solving, exam shortcuts, and numerical examples.'
        },
        {
          title: 'NPTEL - Linear Algebra by IIT Madras',
          type: 'Video Course',
          author: 'NPTEL / IIT Madras',
          url: 'https://nptel.ac.in/courses/111106051',
          desc: 'Formal university-level lectures covering vector spaces, inner products, & transformations.'
        },
        {
          title: "Paul's Online Math Notes - Linear Algebra",
          type: 'PDF Notes',
          author: 'Lamar University',
          url: 'https://tutorial.math.lamar.edu/Classes/LinAlg/LinAlg.aspx',
          desc: 'Free downloadable lecture notes with worked solutions for determinants and matrix algebra.'
        }
      ]
    },
    {
      courseId: 'sem3-lp',
      courseTitle: 'Linear Programming & Optimization',
      color: '#a16c39',
      resources: [
        {
          title: 'Kauserwise - Operations Research Complete Series',
          type: 'YouTube Playlist',
          author: 'Kauserwise',
          url: 'https://www.youtube.com/@kauserwise',
          desc: 'Simple manual calculations for Simplex Method, Transportation (VAM), & Hungarian Method.'
        },
        {
          title: 'Dr. Gajendra Purohit - LPP & Optimization Techniques',
          type: 'YouTube Playlist',
          author: 'Dr. Gajendra Purohit',
          url: 'https://www.youtube.com/@gajendrapurohit',
          desc: 'Graphical method, Big M Method, and duality problem-solving for engineering exams.'
        },
        {
          title: 'Tutorialspoint - Operations Research Guide',
          type: 'Online Notes',
          author: 'Tutorialspoint',
          url: 'https://www.tutorialspoint.com/operations_research/index.htm',
          desc: 'Step-by-step solved examples for LPP, Transportation, & Assignment problems.'
        }
      ]
    },
    {
      courseId: 'sem3-dm',
      courseTitle: 'Data Mining & Exploration',
      color: '#437662',
      resources: [
        {
          title: 'Gate Smashers - Data Mining & Data Warehousing',
          type: 'YouTube Playlist',
          author: 'Gate Smashers',
          url: 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiHexyDzYgry0YZN29e7HdNB',
          desc: 'Core lectures on Apriori Algorithm, Decision Trees, k-means, and Data Cleaning.'
        },
        {
          title: 'Knowledge Gate - Data Mining Series',
          type: 'YouTube Series',
          author: 'Sanchit Jain (Knowledge Gate)',
          url: 'https://www.youtube.com/@KnowledgeGate_KG',
          desc: 'Structured exam notes and classification / clustering lecture videos.'
        },
        {
          title: 'Javatpoint - Data Mining Notes & Tutorials',
          type: 'Online Notes',
          author: 'Javatpoint',
          url: 'https://www.javatpoint.com/data-mining-tutorial',
          desc: 'Detailed diagrams and explanation of KDD process, association mining, and evaluation.'
        }
      ]
    },
    {
      courseId: 'sem3-dss',
      courseTitle: 'Decision Support Systems & Data Warehousing',
      color: '#a45851',
      resources: [
        {
          title: 'Gate Smashers - Data Warehouse Architecture & OLAP',
          type: 'YouTube Playlist',
          author: 'Gate Smashers',
          url: 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiHexyDzYgry0YZN29e7HdNB',
          desc: 'Star Schema, Snowflake Schema, ETL vs ELT, and OLAP vs OLTP operations.'
        },
        {
          title: 'Neso Academy - Data Warehousing Foundations',
          type: 'YouTube Series',
          author: 'Neso Academy',
          url: 'https://www.youtube.com/@nesoacademy',
          desc: 'High quality whiteboard lectures on multi-dimensional data modeling.'
        },
        {
          title: 'Tutorialspoint - Data Warehousing Guide',
          type: 'Online Notes',
          author: 'Tutorialspoint',
          url: 'https://www.tutorialspoint.com/dwh/index.htm',
          desc: 'Clean summaries of DW models, schema design, and OLAP slice/dice operations.'
        }
      ]
    },
    {
      courseId: 'sem3-hindi',
      courseTitle: 'Hindi Bhasha Kaushal (हिंदी भाषा कौशल)',
      color: '#407780',
      resources: [
        {
          title: 'Dr. Pawan Mishra - Hindi Bhasha Kaushal Lectures',
          type: 'YouTube Series',
          author: 'Learn to Know',
          url: 'https://www.youtube.com/results?search_query=Dr+Pawan+Mishra+Hindi+Bhasha+Kaushal',
          desc: 'Lectures on श्रवण, वाचन, पठन, एवं लेखन कौशल.'
        },
        {
          title: 'Nitya Classes - Hindi Bhasha Kaushal',
          type: 'YouTube Playlist',
          author: 'Nitya Classes',
          url: 'https://www.youtube.com/@NityaClasses',
          desc: 'University course unit coverage and language skill methods.'
        },
        {
          title: 'IGNOU eGyanKosh - Hindi Bhasha Kaushal Official Material',
          type: 'PDF Notes',
          author: 'eGyanKosh IGNOU',
          url: 'https://egyankosh.ac.in/',
          desc: 'Free downloadable textbook PDFs for Hindi Bhasha Kaushal units.'
        }
      ]
    }
  ];

  function openStudyHubModal(courseId = 'all') {
    renderStudyHubContent(courseId);
    
    if (DOM.hubCourseTabs) {
      DOM.hubCourseTabs.querySelectorAll('.segmented-btn').forEach(b => {
        if (b.getAttribute('data-hub') === courseId) b.classList.add('active');
        else b.classList.remove('active');
      });
    }

    DOM.studyHubModal.classList.add('active');
  }

  function renderStudyHubContent(filterHub = 'all') {
    const container = document.getElementById('study-hub-content');
    if (!container) return;

    let items = [];
    INBUILT_STUDY_HUB.forEach(group => {
      if (filterHub === 'all' || group.courseId === filterHub) {
        group.resources.forEach(r => {
          items.push({ ...r, courseTitle: group.courseTitle, color: group.color });
        });
      }
    });

    if (items.length === 0) {
      container.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 30px;">No specific playlists configured for this course yet. Click "All Subjects" above to browse all playlists.</div>`;
      return;
    }

    container.innerHTML = items.map(item => `
      <div class="hub-card">
        <div class="hub-info">
          <span class="hub-type-badge">
            ${item.type} &bull; ${item.author}
          </span>
          <h4 class="hub-title">${item.title}</h4>
          <p class="hub-desc">${item.desc}</p>
        </div>
        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary hub-btn">
          <span>Open Link</span> <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 11px;"></i>
        </a>
      </div>
    `).join('');
  }

  // Study Hub Event Listeners
  if (DOM.openStudyHubModalBtn) DOM.openStudyHubModalBtn.addEventListener('click', () => openStudyHubModal('all'));
  if (DOM.closeStudyHubModalBtn) DOM.closeStudyHubModalBtn.addEventListener('click', () => DOM.studyHubModal.classList.remove('active'));
  if (DOM.cancelStudyHubModalBtn) DOM.cancelStudyHubModalBtn.addEventListener('click', () => DOM.studyHubModal.classList.remove('active'));

  if (DOM.hubCourseTabs) {
    DOM.hubCourseTabs.addEventListener('click', function(e) {
      const btn = e.target.closest('.segmented-btn');
      if (!btn) return;
      DOM.hubCourseTabs.querySelectorAll('.segmented-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const hubId = btn.getAttribute('data-hub');
      renderStudyHubContent(hubId);
    });
  }

  /* ==========================================================================
     Pomodoro Focus Timer & Daily Streak System Engine
     ========================================================================== */

  let streakState = {
    count: 1,
    lastDate: '',
    log: []
  };

  function loadStreakState() {
    try {
      const savedCount = localStorage.getItem('syllabusPro_streakCount');
      const savedDate = localStorage.getItem('syllabusPro_streakDate');
      const savedLog = localStorage.getItem('syllabusPro_streakLog');

      const todayStr = new Date().toISOString().slice(0, 10);

      if (savedDate) {
        const last = new Date(savedDate);
        const today = new Date(todayStr);
        const diffDays = Math.floor((today - last) / (1000 * 60 * 60 * 24));

        if (diffDays === 0 || diffDays === 1) {
          streakState.count = parseInt(savedCount, 10) || 1;
        } else {
          streakState.count = 1;
        }
        streakState.lastDate = savedDate;
      } else {
        streakState.count = 1;
        streakState.lastDate = todayStr;
      }

      streakState.log = savedLog ? JSON.parse(savedLog) : [
        `${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - Started Syllabus Tracking!`
      ];
    } catch (e) {
      streakState.count = 1;
    }
    updateStreakUI();
  }

  function recordActivity(desc) {
    const todayStr = new Date().toISOString().slice(0, 10);
    const nowTimeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (streakState.lastDate !== todayStr) {
      const last = streakState.lastDate ? new Date(streakState.lastDate) : null;
      const today = new Date(todayStr);
      if (last) {
        const diffDays = Math.floor((today - last) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          streakState.count++;
          triggerConfetti();
          showToast(`🔥 Daily Streak Increased to ${streakState.count} days!`, 'fa-fire', 'var(--accent-amber)');
        } else if (diffDays > 1) {
          streakState.count = 1;
        }
      }
      streakState.lastDate = todayStr;
    }

    streakState.log.unshift(`${nowTimeStr} - ${desc}`);
    if (streakState.log.length > 20) streakState.log.pop();

    localStorage.setItem('syllabusPro_streakCount', streakState.count);
    localStorage.setItem('syllabusPro_streakDate', streakState.lastDate);
    localStorage.setItem('syllabusPro_streakLog', JSON.stringify(streakState.log));

    updateStreakUI();
  }

  function updateStreakUI() {
    if (DOM.statStreakCount) DOM.statStreakCount.textContent = `${streakState.count} day${streakState.count > 1 ? 's' : ''}`;
    if (DOM.streakModalCount) DOM.streakModalCount.textContent = streakState.count;

    if (DOM.streakActivityLog) {
      DOM.streakActivityLog.innerHTML = streakState.log.map(item => `
        <div style="padding: 6px 10px; background: var(--bg-secondary); border-radius: var(--radius-sm); border: 1px solid var(--border-subtle); display: flex; align-items: center; gap: 8px;">
          <i class="fa-solid fa-fire" style="color: var(--accent-amber); font-size: 11px;"></i> <span>${item}</span>
        </div>
      `).join('');
    }
  }

  /* Pomodoro Timer Engine */
  const POMO_DURATIONS = {
    work: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60
  };

  let pomoState = {
    mode: 'work',
    timeLeft: 25 * 60,
    isRunning: false,
    timerId: null,
    sessionsToday: 0
  };

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  function updatePomoDisplay() {
    const timeStr = formatTime(pomoState.timeLeft);
    if (DOM.pomoTimerText) DOM.pomoTimerText.textContent = timeStr;
    if (DOM.pomoHeaderTime) DOM.pomoHeaderTime.textContent = timeStr;

    if (DOM.pomoStatusLabel) {
      if (pomoState.mode === 'work') DOM.pomoStatusLabel.textContent = pomoState.isRunning ? 'Focus Mode' : 'Ready to Focus';
      else if (pomoState.mode === 'shortBreak') DOM.pomoStatusLabel.textContent = 'Short Break';
      else DOM.pomoStatusLabel.textContent = 'Long Break';
    }

    if (DOM.pomoSessionsCount) {
      DOM.pomoSessionsCount.innerHTML = `🍅 Completed Focus Sessions Today: <strong>${pomoState.sessionsToday}</strong>`;
    }
  }

  function startPomoTimer() {
    if (pomoState.isRunning) return;
    pomoState.isRunning = true;

    if (DOM.pomoStartBtn) DOM.pomoStartBtn.style.display = 'none';
    if (DOM.pomoPauseBtn) DOM.pomoPauseBtn.style.display = 'inline-flex';
    if (DOM.pomoClockBox) DOM.pomoClockBox.classList.add('running');

    pomoState.timerId = setInterval(() => {
      if (pomoState.timeLeft > 0) {
        pomoState.timeLeft--;
        updatePomoDisplay();
      } else {
        pausePomoTimer();
        if (pomoState.mode === 'work') {
          pomoState.sessionsToday++;
          triggerConfetti();
          showToast('🎉 Focus Session Completed! Take a break.', 'fa-circle-check', 'var(--accent-green)');
          recordActivity('Completed 25-min Pomodoro Focus Session 🍅');
          switchPomoMode('shortBreak');
        } else {
          showToast('Break time over! Ready for the next focus session.', 'fa-bell', 'var(--accent-blue)');
          switchPomoMode('work');
        }
      }
    }, 1000);
  }

  function pausePomoTimer() {
    pomoState.isRunning = false;
    if (pomoState.timerId) clearInterval(pomoState.timerId);
    if (DOM.pomoStartBtn) DOM.pomoStartBtn.style.display = 'inline-flex';
    if (DOM.pomoPauseBtn) DOM.pomoPauseBtn.style.display = 'none';
    if (DOM.pomoClockBox) DOM.pomoClockBox.classList.remove('running');
  }

  function resetPomoTimer() {
    pausePomoTimer();
    pomoState.timeLeft = POMO_DURATIONS[pomoState.mode];
    updatePomoDisplay();
  }

  function switchPomoMode(mode) {
    pausePomoTimer();
    pomoState.mode = mode;
    pomoState.timeLeft = POMO_DURATIONS[mode];

    if (DOM.pomoModeTabs) {
      DOM.pomoModeTabs.querySelectorAll('.segmented-btn').forEach(b => {
        if (b.getAttribute('data-pomo-mode') === mode) b.classList.add('active');
        else b.classList.remove('active');
      });
    }

    updatePomoDisplay();
  }

  // Pomodoro Modal Listeners
  if (DOM.openPomoModalBtn) DOM.openPomoModalBtn.addEventListener('click', () => DOM.pomoModal.classList.add('active'));
  if (DOM.closePomoModalBtn) DOM.closePomoModalBtn.addEventListener('click', () => DOM.pomoModal.classList.remove('active'));
  if (DOM.cancelPomoModalBtn) DOM.cancelPomoModalBtn.addEventListener('click', () => DOM.pomoModal.classList.remove('active'));

  if (DOM.pomoStartBtn) DOM.pomoStartBtn.addEventListener('click', startPomoTimer);
  if (DOM.pomoPauseBtn) DOM.pomoPauseBtn.addEventListener('click', pausePomoTimer);
  if (DOM.pomoResetBtn) DOM.pomoResetBtn.addEventListener('click', resetPomoTimer);

  if (DOM.pomoModeTabs) {
    DOM.pomoModeTabs.addEventListener('click', function(e) {
      const btn = e.target.closest('.segmented-btn');
      if (!btn) return;
      const mode = btn.getAttribute('data-pomo-mode');
      switchPomoMode(mode);
    });
  }

  // Streak Modal Listeners
  if (DOM.streakCardBtn) DOM.streakCardBtn.addEventListener('click', () => DOM.streakModal.classList.add('active'));
  if (DOM.closeStreakModalBtn) DOM.closeStreakModalBtn.addEventListener('click', () => DOM.streakModal.classList.remove('active'));
  if (DOM.cancelStreakModalBtn) DOM.cancelStreakModalBtn.addEventListener('click', () => DOM.streakModal.classList.remove('active'));

  DOM.importJsonTriggerBtn.addEventListener('click', () => DOM.importFileInput.click());

  DOM.importFileInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(evt) {
      try {
        const imported = JSON.parse(evt.target.result);
        if (Array.isArray(imported)) {
          state.courses = imported;
          saveState();
          DOM.backupModal.classList.remove('active');
          showToast('Syllabus data restored successfully!', 'fa-circle-check', 'var(--accent-green)');
        } else {
          alert('Invalid format: JSON must contain an array of courses.');
        }
      } catch (err) {
        alert('Failed to parse JSON file.');
      }
    };
    reader.readAsText(file);
  });

  DOM.resetDefaultBtn.addEventListener('click', function() {
    if (confirm('Reset all syllabi data to default sample courses? Any unsaved custom courses will be replaced.')) {
      state.courses = JSON.parse(JSON.stringify(DEFAULT_COURSES));
      saveState();
      DOM.backupModal.classList.remove('active');
      showToast('Preset syllabi reloaded!', 'fa-arrow-rotate-left', 'var(--accent-blue)');
    }
  });

  /* ==========================================================================
     Header Controls & Filter Listeners
     ========================================================================== */

  DOM.globalSearch.addEventListener('input', function(e) {
    state.searchQuery = e.target.value;
    renderApp();
  });

  DOM.themeToggle.addEventListener('click', toggleTheme);

  const mobileStatus = document.getElementById('mobile-status');
  DOM.statusTabs.querySelectorAll('button').forEach(button => {
    mobileStatus.add(new Option(button.textContent, button.dataset.tab));
  });
  mobileStatus.addEventListener('change', () => {
    DOM.statusTabs.querySelectorAll('button')[mobileStatus.selectedIndex].click();
  });

  DOM.statusTabs.addEventListener('click', function(e) {
    const btn = e.target.closest('.segmented-btn');
    if (!btn) return;
    DOM.statusTabs.querySelectorAll('.segmented-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.activeTab = mobileStatus.value = btn.dataset.tab;
    renderApp();
  });

  DOM.courseFilterSelect.addEventListener('change', function(e) {
    state.filterCourse = e.target.value;
    renderApp();
  });

  DOM.sortSelect.addEventListener('change', function(e) {
    state.sortBy = e.target.value;
    renderApp();
  });

  DOM.toggleAllSyllabiBtn.addEventListener('click', () => {
    const visible = state.courses.filter(c => state.filterCourse === 'all' || state.filterCourse === c.id);
    const expand = !visible.every(c => c.expanded);
    visible.forEach(c => c.expanded = expand);
    saveState();
  });

  // Keep focus inside the active dialog, then return to its trigger.
  const workspace = document.querySelector('.app-container');
  document.querySelectorAll('.modal-overlay').forEach(dialog => {
    const title = dialog.querySelector('.modal-title');
    title.id ||= dialog.id + '-title';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', title.id);
    let trigger;
    new MutationObserver(() => {
      const open = dialog.classList.contains('active');
      if (open) trigger = document.activeElement;
      workspace.inert = !!document.querySelector('.modal-overlay.active');
      if (open) {
        dialog.querySelector('.modal-card').scrollTop = 0;
        dialog.querySelector('.modal-header button').focus({ preventScroll: true });
      } else if (trigger?.isConnected) {
        trigger.focus({ preventScroll: true });
      }
    }).observe(dialog, { attributes: true, attributeFilter: ['class'] });
    dialog.addEventListener('keydown', event => {
      if (event.key === 'Escape') dialog.querySelector('.modal-header button').click();
    });
  });

  // Init Date String
  function initDateDisplay() {
    const now = new Date();
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    DOM.currentDateStr.textContent = now.toLocaleDateString(undefined, options);
  }

  /* ==========================================================================
     App Boot Initialization
     ========================================================================== */

  function init() {
    initDateDisplay();
    loadState();
    loadStreakState();
    updatePomoDisplay();
    applyTheme(state.theme);
    renderApp();
  }

  // Launch on DOM Ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
