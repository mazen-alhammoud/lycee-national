import eng603Cover from '../assets/ENG 603.avif';

/* ══════════════════════════════════════════════════════════════════
   ENG 603 — Shared types & data
   ══════════════════════════════════════════════════════════════════ */

/* ── Types ── */

export interface PhaseItem {
  type: 'question' | 'reading' | 'video' | 'activity' | 'lab' | 'quiz' | 'discussion' | 'submission' | 'reflection' | 'peer-review' | 'presentation';
  label: string;
  done?: boolean;
}

export interface WeekPhase {
  title: string;
  items: PhaseItem[];
}

export interface SuggestedResource {
  title: string;
  author?: string;
  type: 'reading' | 'video';
  duration?: string;
  url?: string;
}

export interface Week {
  number: number;
  title: string;
  description: string;
  intro?: string;
  suggestedReadings?: SuggestedResource[];
  suggestedVideos?: SuggestedResource[];
  status: 'completed' | 'current' | 'locked';
  preStudio: WeekPhase;
  inStudio: WeekPhase;
  postStudio: WeekPhase;
}

export interface QuizQuestion {
  id: string;
  text: string;
  options: [string, string, string, string];
  correctAnswer: number;
  tag?: string;
  level?: 'A' | 'B' | 'C';
}

export interface WeekQuizzes {
  preStudio: QuizQuestion[];
  inStudio: QuizQuestion[];
  postStudio: QuizQuestion[];
}

/* ── Studio ── */

export const STUDIO = {
  code: 'ENG 603',
  title: 'Build a Wearable That Understands the Human Body',
  image: eng603Cover,
  domain: 'Engineer the World',
  format: 'Systems Lab',
  dimension: 'Systems & Critical Thinking',
  weeks: 8,
  progress: 60,
  description:
    "You\u2019ll design a wearable device that monitors biological signals \u2014 heart rate, movement, skin conductance \u2014 and translates that data into actionable health insights. This studio bridges hardware prototyping, signal processing, and human-centered design.",
  outcomes: [
    'Design and prototype a functional wearable sensor device',
    'Process and interpret real-time biological signals',
    'Apply signal processing techniques to noisy sensor data',
    'Evaluate the accuracy and limitations of wearable health technology',
    'Present a working prototype with documented design rationale',
  ],
};

/* ── Weeks ── */

export const WEEKS: Week[] = [
  {
    number: 1,
    title: 'The Body as a Signal Source',
    description: 'Understand the biological signals the human body produces and how sensors can detect them.',
    intro: 'This week you will explore the human body as a rich source of measurable signals — from heart rate and muscle activity to skin conductance and motion. You will learn what biosignals are, how they are generated, and why they matter for wearable technology. Through readings, videos, hands-on data exploration, and group discussion, you will map biological signals to real-world wearable applications and begin thinking critically about which signals are easiest and hardest to capture.',
    suggestedReadings: [
      { title: 'Introduction to Biomedical Engineering (Ch. 1–2)', author: 'John Enderle & Joseph Bronzino', type: 'reading' },
      { title: 'The Body Electric: Electromagnetism and the Foundation of Life', author: 'Robert Becker & Gary Selden', type: 'reading' },
      { title: 'Biosignal and Medical Image Processing (Ch. 1: Biosignal Overview)', author: 'John L. Semmlow', type: 'reading' },
    ],
    suggestedVideos: [
      { title: 'How Your Body Talks Through Signals', type: 'video', duration: '12 min' },
      { title: 'What Is an ECG and How Does It Work?', type: 'video', duration: '8 min' },
      { title: 'The Science of Skin Conductance', type: 'video', duration: '10 min' },
      { title: 'Wearable Sensors — From Sci-Fi to Real Life', type: 'video', duration: '15 min' },
    ],
    status: 'completed',
    preStudio: {
      title: 'Pre-Studio',
      items: [
        { type: 'question', label: 'What biological signals do you think your body is producing right now?', done: true },
        { type: 'question', label: 'Have you ever used a wearable device? What did it measure?', done: true },
        { type: 'reading', label: 'Introduction to Biosignals (Chapter 1)', done: true },
        { type: 'video', label: 'Watch: How Your Body Talks Through Signals (12 min)', done: true },
      ],
    },
    inStudio: {
      title: 'In-Studio',
      items: [
        { type: 'lab', label: 'Explore heart rate, EMG, and skin conductance data using sample datasets', done: true },
        { type: 'activity', label: 'Group brainstorm: Map 10 body signals to potential wearable applications', done: true },
        { type: 'discussion', label: 'Class discussion: Which signals are easiest vs. hardest to capture?', done: true },
      ],
    },
    postStudio: {
      title: 'Post-Studio',
      items: [
        { type: 'reflection', label: 'Which biological signal interests you most and why? (300 words)', done: true },
        { type: 'quiz', label: 'Biosignals fundamentals quiz (10 questions)', done: true },
      ],
    },
  },
  {
    number: 2,
    title: 'Sensors, Circuits & Microcontrollers',
    description: 'Learn the hardware fundamentals: how sensors convert physical signals into electrical data.',
    status: 'completed',
    preStudio: {
      title: 'Pre-Studio',
      items: [
        { type: 'question', label: 'How do you think a pulse oximeter on your finger knows your heart rate?', done: true },
        { type: 'question', label: 'What is the difference between analog and digital signals?', done: true },
        { type: 'reading', label: 'Sensor Types & Signal Conditioning', done: true },
      ],
    },
    inStudio: {
      title: 'In-Studio',
      items: [
        { type: 'lab', label: 'Wire a pulse sensor to an Arduino and read live data', done: true },
        { type: 'activity', label: 'Experiment: Test sensor placement on wrist, finger, and earlobe', done: true },
        { type: 'lab', label: 'Debug common wiring issues with your lab partner', done: true },
      ],
    },
    postStudio: {
      title: 'Post-Studio',
      items: [
        { type: 'quiz', label: 'Sensor fundamentals quiz', done: true },
        { type: 'submission', label: 'Upload a photo of your working circuit with serial output screenshot', done: true },
      ],
    },
  },
  {
    number: 3,
    title: 'Signal Processing Basics',
    description: 'Clean noisy sensor data using filtering and smoothing techniques.',
    status: 'completed',
    preStudio: {
      title: 'Pre-Studio',
      items: [
        { type: 'question', label: 'Why do you think raw sensor data is often "noisy"? What could cause that noise?', done: true },
        { type: 'question', label: 'If you had to smooth a jagged line on a graph, how would you approach it?', done: true },
        { type: 'reading', label: 'Noise, Filters & Fourier Transforms (Introduction)', done: true },
        { type: 'video', label: 'Watch: Visualizing the Fourier Transform (18 min)', done: true },
      ],
    },
    inStudio: {
      title: 'In-Studio',
      items: [
        { type: 'lab', label: 'Apply low-pass and moving-average filters to raw sensor data', done: true },
        { type: 'activity', label: 'Compare filter settings: What happens when the window is too small vs. too large?', done: true },
        { type: 'discussion', label: 'When does filtering remove important data vs. just noise?', done: true },
      ],
    },
    postStudio: {
      title: 'Post-Studio',
      items: [
        { type: 'submission', label: 'Filtered vs. raw data comparison report with visualizations', done: true },
        { type: 'reflection', label: 'What surprised you about the filtering process?', done: true },
      ],
    },
  },
  {
    number: 4,
    title: 'Designing for the Human Body',
    description: 'Explore ergonomics, material choices, and form factors for wearable devices.',
    status: 'completed',
    preStudio: {
      title: 'Pre-Studio',
      items: [
        { type: 'question', label: 'What makes a wearable device comfortable vs. annoying to wear all day?', done: true },
        { type: 'question', label: 'Pick a wearable you own \u2014 what would you redesign about its physical form?', done: true },
        { type: 'reading', label: 'Wearable Design Principles & Ergonomics', done: true },
      ],
    },
    inStudio: {
      title: 'In-Studio',
      items: [
        { type: 'activity', label: 'Tear-down analysis of an existing wearable device', done: true },
        { type: 'activity', label: 'Sketch 3 different form factor concepts for your wearable', done: true },
        { type: 'peer-review', label: 'Present sketches to your table group and get feedback', done: true },
      ],
    },
    postStudio: {
      title: 'Post-Studio',
      items: [
        { type: 'submission', label: 'Initial wearable concept sketches (3 directions) with annotations', done: true },
        { type: 'reflection', label: 'Which design direction are you leaning toward and why?', done: true },
      ],
    },
  },
  {
    number: 5,
    title: 'Prototype v1 \u2014 First Build',
    description: 'Build your first working prototype that reads at least one biological signal.',
    status: 'current',
    preStudio: {
      title: 'Pre-Studio',
      items: [
        { type: 'question', label: 'What is the single most important thing your prototype must do in this first version?' },
        { type: 'question', label: 'What are you most worried about going wrong during assembly?' },
        { type: 'reading', label: 'Rapid Prototyping Best Practices for Wearables' },
      ],
    },
    inStudio: {
      title: 'In-Studio',
      items: [
        { type: 'lab', label: 'Assemble your wearable prototype with chosen sensor' },
        { type: 'lab', label: 'Write firmware to collect and log data' },
        { type: 'peer-review', label: 'Share prototype with a partner for hands-on feedback' },
      ],
    },
    postStudio: {
      title: 'Post-Studio',
      items: [
        { type: 'submission', label: 'Prototype v1 demo video (2\u20133 minutes)' },
        { type: 'reflection', label: "What worked, what didn't, and what will you fix next week?" },
      ],
    },
  },
  {
    number: 6,
    title: 'From Data to Insight',
    description: 'Turn raw sensor readings into meaningful health metrics and visualizations.',
    status: 'locked',
    preStudio: {
      title: 'Pre-Studio',
      items: [
        { type: 'question', label: 'What is the difference between raw data and an actionable health insight?' },
        { type: 'question', label: "Think of a health app dashboard you've seen \u2014 what made it clear or confusing?" },
        { type: 'reading', label: 'Data Interpretation in Health Wearables' },
      ],
    },
    inStudio: {
      title: 'In-Studio',
      items: [
        { type: 'lab', label: 'Build a real-time dashboard for your sensor data' },
        { type: 'activity', label: 'Add threshold alerts: When should the wearer be notified?' },
        { type: 'discussion', label: 'Ethics: What health data should a device share vs. keep private?' },
      ],
    },
    postStudio: {
      title: 'Post-Studio',
      items: [
        { type: 'submission', label: 'Dashboard screenshot with annotated insights' },
        { type: 'quiz', label: 'Data visualization and interpretation quiz' },
      ],
    },
  },
  {
    number: 7,
    title: 'Testing, Accuracy & Limitations',
    description: 'Validate your device against known standards and understand its failure modes.',
    status: 'locked',
    preStudio: {
      title: 'Pre-Studio',
      items: [
        { type: 'question', label: "How would you prove that your wearable's readings are trustworthy?" },
        { type: 'question', label: 'What could go wrong if a medical device gave inaccurate readings?' },
        { type: 'reading', label: 'Validation Methods for Wearable Devices' },
      ],
    },
    inStudio: {
      title: 'In-Studio',
      items: [
        { type: 'lab', label: 'Compare your device readings to a reference device' },
        { type: 'activity', label: 'Stress-test: How does your device perform during motion, heat, or sweat?' },
        { type: 'discussion', label: 'When is "good enough" accuracy actually good enough?' },
      ],
    },
    postStudio: {
      title: 'Post-Studio',
      items: [
        { type: 'submission', label: 'Accuracy analysis report with error margins and edge cases' },
        { type: 'reflection', label: 'What limitations of your device are acceptable vs. need fixing?' },
      ],
    },
  },
  {
    number: 8,
    title: 'Final Presentation & Prototype v2',
    description: 'Refine your prototype based on testing and present your complete project.',
    status: 'locked',
    preStudio: {
      title: 'Pre-Studio',
      items: [
        { type: 'question', label: 'What is the #1 improvement you want to make based on Week 7 testing?' },
        { type: 'question', label: 'Who is the target user for your device, and what would convince them to wear it?' },
        { type: 'reading', label: 'Presenting Technical Prototypes: Storytelling + Data' },
      ],
    },
    inStudio: {
      title: 'In-Studio',
      items: [
        { type: 'lab', label: 'Iterate on prototype based on Week 7 findings' },
        { type: 'activity', label: 'Practice your 10-minute presentation with a peer' },
        { type: 'presentation', label: 'Live demo + 10-minute presentation to panel' },
      ],
    },
    postStudio: {
      title: 'Post-Studio',
      items: [
        { type: 'submission', label: 'Final design documentation package' },
        { type: 'reflection', label: 'What would you change with another 8 weeks?' },
      ],
    },
  },
];

/* ══════════════════════════════════════════════════════════════════
   QUIZ DATA — 10 questions per Pre-Studio & Post-Studio per week
   ══════════════════════════════════════════════════════════════════ */

export const QUIZ_DATA: Record<number, WeekQuizzes> = {
  /* ── Week 1: The Body as a Signal Source ── */
  1: {
    preStudio: [
      { id: 'w1-pre-1', text: 'A photoplethysmography (PPG) sensor shows increased amplitude during intense arm movement. Which explanation is MOST plausible?', options: ['Increased stroke volume alone', 'Increased venous return only', 'Motion-induced optical distortion affecting reflected light', 'Sudden sympathetic surge independent of movement'], correctAnswer: 2, tag: 'SYS/ENG → C2 Mechanism & Causal Chain', level: 'B' },
      { id: 'w1-pre-2', text: 'To determine whether signal spikes are physiological or artifact, the MOST rigorous first test is:', options: ['Compare readings to another identical sensor on the same limb', 'Compare readings during movement vs controlled stillness', 'Increase sampling frequency', 'Recalibrate software thresholds'], correctAnswer: 1, tag: 'SYS/ENG → C3 Variable Isolation & Controlled Testing', level: 'C' },
      { id: 'w1-pre-3', text: 'A wearable measures skin conductance. Which variable is MOST likely to act as a confound?', options: ['Emotional stress', 'Ambient temperature', 'Heart rate', 'Blood oxygen saturation'], correctAnswer: 1, tag: 'SYS/ENG → C1 System Representation & Boundary Definition', level: 'B' },
      { id: 'w1-pre-4', text: 'Which scenario BEST demonstrates a system boundary error?', options: ['Ignoring battery voltage drift', 'Failing to account for user hydration state', 'Not including environmental temperature in analysis', 'Assuming sensor output equals physiological truth'], correctAnswer: 3, tag: 'SYS/ENG → C1 System Representation & Boundary Definition', level: 'C' },
      { id: 'w1-pre-5', text: 'When measurement uncertainty is high, the BEST epistemic position is:', options: ['Reject the system entirely', 'Accept the mean value', 'Quantify uncertainty and test competing hypotheses', 'Adjust output visually'], correctAnswer: 2, tag: 'SYS/ENG → C6 Strategic Decision-Making Under Uncertainty', level: 'B' },
    ],
    inStudio: [
      { id: 'w1-in-1', text: 'A heart rate sensor displays oscillatory noise at 0.5 Hz unrelated to physiology. This MOST likely indicates:', options: ['True arrhythmia', 'Sampling aliasing', 'Sensor hardware failure', 'Psychological stress'], correctAnswer: 1, tag: 'SYS/ENG → C2 Mechanism & Causal Chain', level: 'C' },
      { id: 'w1-in-2', text: 'If smoothing reduces noise but attenuates peak amplitude, this represents:', options: ['Overfitting', 'A bias\u2013variance trade-off', 'Hardware malfunction', 'Increased physiological stability'], correctAnswer: 1, tag: 'SYS/ENG → C4 Constraint & Trade-Off Modeling', level: 'C' },
      { id: 'w1-in-3', text: 'You suspect motion artifact. Which experimental design is MOST valid?', options: ['Compare readings across two different users', 'Increase signal gain', 'Hold physiology constant while varying movement systematically', 'Replace the battery'], correctAnswer: 2, tag: 'SYS/ENG → C3 Variable Isolation & Controlled Testing', level: 'C' },
      { id: 'w1-in-4', text: 'If two sensors disagree systematically during high motion, the MOST likely explanation is:', options: ['Both are equally correct', 'Random measurement error', 'Differential sensitivity to motion artifact', 'User physiology instability'], correctAnswer: 2, tag: 'SYS/ENG → C2 Mechanism & Causal Chain', level: 'C' },
      { id: 'w1-in-5', text: 'Which BEST reflects systems-level thinking?', options: ['Adjusting one hardware issue', 'Modeling signal source, sensor mechanics, environment, and processing pipeline', 'Rewriting code', 'Replacing components'], correctAnswer: 1, tag: 'SYS/ENG → C1 System Representation & Boundary Definition', level: 'C' },
      { id: 'w1-in-6', text: 'If your sensor underestimates peaks during exercise, the FIRST conceptual concern is:', options: ['Aesthetic design', 'Sampling frequency or filtering bias', 'User posture', 'Battery level'], correctAnswer: 1, tag: 'SYS/ENG → C4 Constraint & Trade-Off Modeling', level: 'C' },
    ],
    postStudio: [
      { id: 'w1-post-1', text: 'A wearable performs well in lab conditions but poorly outdoors. The MOST rigorous explanation is:', options: ['User variability', 'Environmental variables outside original system boundary', 'Software degradation', 'Random error'], correctAnswer: 1, tag: 'SYS/ENG → C1 System Representation & Boundary Definition', level: 'B' },
      { id: 'w1-post-2', text: 'Which is the STRONGEST evidence that your wearable measures physiology rather than noise?', options: ['Data appears smooth', 'Output aligns with a validated external reference under controlled testing', 'Signal amplitude increases', 'The device turns on'], correctAnswer: 1, tag: 'SYS/ENG → C3 Variable Isolation & Controlled Testing', level: 'C' },
      { id: 'w1-post-3', text: 'If heart rate increases but accelerometer data remains constant, the MOST plausible interpretation is:', options: ['Motion artifact', 'Physiological change independent of movement', 'Sensor malfunction', 'Coding error'], correctAnswer: 1, tag: 'SYS/ENG → C2 Mechanism & Causal Chain', level: 'B' },
      { id: 'w1-post-4', text: 'Which BEST defines a failure mode in this system?', options: ['Code crashes', 'Sensor battery drains', 'Output deviates predictably under specific constraints', 'Device stops charging'], correctAnswer: 2, tag: 'SYS/ENG → C5 Feedback, Debugging & Optimization Strategy', level: 'C' },
      { id: 'w1-post-5', text: 'Repeated consistent measurement under identical conditions increases:', options: ['Validity', 'Reliability', 'Accuracy automatically', 'Precision and validity equally'], correctAnswer: 1, tag: 'SYS/ENG → C5 Feedback, Debugging & Optimization Strategy', level: 'B' },
      { id: 'w1-post-6', text: 'If redesigning for elderly patients, the MOST critical adjustment would be:', options: ['Increase brightness', 'Adjust signal interpretation thresholds for different physiological ranges', 'Change strap color', 'Increase marketing'], correctAnswer: 1, tag: 'CRE/DES → G3 Human & Context Modeling', level: 'C' },
      { id: 'w1-post-7', text: 'If your hypothesis about signal behavior is wrong, the MOST appropriate response is:', options: ['Modify the dataset', 'Redefine the problem boundary and retest', 'Ignore outliers', 'Simplify results'], correctAnswer: 1, tag: 'SYS/ENG → C6 Strategic Decision-Making Under Uncertainty', level: 'B' },
    ],
  },

  /* ── Week 2: Sensors, Circuits & Microcontrollers ── */
  2: {
    preStudio: [
      { id: 'w2-pre-1', text: 'What does a sensor do?', options: ['Processes data in the cloud', 'Converts a physical quantity into an electrical signal', 'Displays information on a screen', 'Stores data permanently'], correctAnswer: 1 },
      { id: 'w2-pre-2', text: 'What is the purpose of an analog-to-digital converter (ADC)?', options: ['To amplify analog signals', 'To convert continuous signals into discrete digital values', 'To filter out noise', 'To transmit data wirelessly'], correctAnswer: 1 },
      { id: 'w2-pre-3', text: 'Which microcontroller platform is commonly used for prototyping wearables?', options: ['PlayStation', 'Arduino', 'Xbox', 'Roku'], correctAnswer: 1 },
      { id: 'w2-pre-4', text: 'What type of signal does a pulse sensor output?', options: ['Digital binary only', 'Analog voltage that varies with blood flow', 'Sound waves', 'Light pulses visible to the eye'], correctAnswer: 1 },
      { id: 'w2-pre-5', text: 'Signal conditioning refers to:', options: ['Training the user to sit still', 'Preparing a raw sensor signal for processing (amplifying, filtering)', 'Conditioning the air in a lab', 'Making signals travel faster'], correctAnswer: 1 },
      { id: 'w2-pre-6', text: 'Why do biosignal sensors often need amplification?', options: ['The signals are visually dim', 'Biological signals are very small (microvolts to millivolts)', 'The Arduino requires high voltage', 'To make the sensor bigger'], correctAnswer: 1 },
      { id: 'w2-pre-7', text: 'What is the sampling rate of a sensor?', options: ['How fast the sensor moves', 'How many measurements it takes per second', 'The price per sample', 'The weight of each sample'], correctAnswer: 1 },
      { id: 'w2-pre-8', text: 'A breadboard is used for:', options: ['Baking electronic components', 'Temporary circuit prototyping without soldering', 'Permanent circuit design', 'Measuring body weight'], correctAnswer: 1 },
      { id: 'w2-pre-9', text: 'What is the difference between analog and digital signals?', options: ['Analog is newer than digital', 'Analog is continuous; digital is discrete', 'There is no difference', 'Digital is always more accurate'], correctAnswer: 1 },
      { id: 'w2-pre-10', text: 'A pulse oximeter uses what type of sensor?', options: ['Pressure sensor', 'Optical/photoplethysmography sensor', 'Temperature sensor', 'Humidity sensor'], correctAnswer: 1 },
    ],
    inStudio: [
      { id: 'w2-in-1', text: 'What is the function of a pull-up resistor in a sensor circuit?', options: ['To increase current flow', 'To ensure a defined logic level when a switch or sensor is open', 'To reduce voltage', 'To filter noise'], correctAnswer: 1 },
      { id: 'w2-in-2', text: 'Which communication protocol is commonly used between Arduino and sensors?', options: ['HTTP', 'I2C or SPI', 'Bluetooth only', 'USB-C'], correctAnswer: 1 },
      { id: 'w2-in-3', text: 'What happens if the sampling rate is too low for a biosignal?', options: ['The signal is amplified', 'Important features of the signal are missed (aliasing)', 'The sensor uses less power', 'Nothing changes'], correctAnswer: 1 },
      { id: 'w2-in-4', text: 'What is the Nyquist frequency?', options: ['The maximum frequency of the sensor', 'Half the sampling rate, setting the upper limit of detectable frequencies', 'The resonance frequency of the circuit', 'The frequency of the power supply'], correctAnswer: 1 },
      { id: 'w2-in-5', text: 'Why is decoupling capacitor placed near a microcontroller?', options: ['To increase computing speed', 'To filter high-frequency noise from the power supply', 'To store data', 'To increase the voltage'], correctAnswer: 1 },
      { id: 'w2-in-6', text: 'What does the serial baud rate determine?', options: ['The volume of the serial monitor', 'The speed of data communication between Arduino and computer', 'The brightness of an LED', 'The sensor accuracy'], correctAnswer: 1 },
      { id: 'w2-in-7', text: 'What type of output does a thermistor provide?', options: ['Digital pulse', 'Resistance that varies with temperature', 'Light output', 'Sound frequency'], correctAnswer: 1 },
      { id: 'w2-in-8', text: 'Why should you avoid running sensor wires near power lines?', options: ['It costs more', 'Electromagnetic interference can corrupt the sensor signal', 'The wires will melt', 'Power lines are underground'], correctAnswer: 1 },
      { id: 'w2-in-9', text: 'What is a voltage divider used for in sensor circuits?', options: ['Doubling the voltage', 'Scaling a voltage to a level readable by the ADC', 'Storing energy', 'Transmitting data wirelessly'], correctAnswer: 1 },
      { id: 'w2-in-10', text: 'What advantage does a 12-bit ADC have over a 10-bit ADC?', options: ['It is faster', 'It provides finer resolution (4096 vs 1024 levels)', 'It uses less power', 'It is physically smaller'], correctAnswer: 1 },
    ],
    postStudio: [
      { id: 'w2-post-1', text: 'During the lab, which sensor placement gave the strongest pulse signal?', options: ['Back of the hand', 'Fingertip', 'Elbow', 'Shoulder'], correctAnswer: 1 },
      { id: 'w2-post-2', text: 'What was the most common wiring mistake you encountered?', options: ['Using too many LEDs', 'Reversed polarity or loose connections', 'Using the wrong programming language', 'Screen was too bright'], correctAnswer: 1 },
      { id: 'w2-post-3', text: 'The serial monitor in Arduino IDE is used to:', options: ['Connect to the internet', 'Display real-time data from the microcontroller', 'Design circuit diagrams', 'Program other devices'], correctAnswer: 1 },
      { id: 'w2-post-4', text: 'Why did the sensor reading fluctuate even when you held still?', options: ['The Arduino was broken', 'Electrical noise, slight movements, and biological variation', 'The room was too cold', 'The sensor was designed to fluctuate'], correctAnswer: 1 },
      { id: 'w2-post-5', text: 'What resolution does a 10-bit ADC provide?', options: ['10 values', '100 values', '1024 values', '10000 values'], correctAnswer: 2 },
      { id: 'w2-post-6', text: 'Why is sensor placement critical for wearable devices?', options: ['Aesthetic reasons only', 'Different locations have different signal quality and noise levels', 'Sensors only work in one location', 'To match the brand guidelines'], correctAnswer: 1 },
      { id: 'w2-post-7', text: 'What does "ground" mean in a circuit?', options: ['The physical ground beneath the building', 'The reference point for voltage measurements (0V)', 'The case of the device', 'The battery'], correctAnswer: 1 },
      { id: 'w2-post-8', text: 'How does pressing a finger harder on a pulse sensor affect the reading?', options: ['No effect at all', 'Can reduce blood flow and distort the signal', 'Always improves accuracy', 'Changes the sensor type'], correctAnswer: 1 },
      { id: 'w2-post-9', text: 'What did you learn about debugging hardware circuits?', options: ['It is unnecessary with modern sensors', 'Systematic checking of connections, power, and signal path is essential', 'You should replace everything immediately', 'Software debugging is identical to hardware debugging'], correctAnswer: 1 },
      { id: 'w2-post-10', text: 'Which factor most affects the quality of your pulse sensor readings?', options: ['The color of the wires', 'Secure skin contact and minimal movement', 'The brand of the breadboard', 'The time of day'], correctAnswer: 1 },
    ],
  },

  /* ── Week 3: Signal Processing Basics ── */
  3: {
    preStudio: [
      { id: 'w3-pre-1', text: 'What is "noise" in the context of sensor data?', options: ['Sound coming from the device', 'Unwanted variations in the signal that obscure the true measurement', 'The main signal of interest', 'A type of sensor'], correctAnswer: 1 },
      { id: 'w3-pre-2', text: 'A low-pass filter:', options: ['Removes low-frequency components', 'Allows low-frequency components through while attenuating high-frequency ones', 'Amplifies all frequencies equally', 'Only works on digital signals'], correctAnswer: 1 },
      { id: 'w3-pre-3', text: 'What is a moving average?', options: ['A filter that computes the average of a sliding window of data points', 'A type of sensor', 'A way to move sensors physically', 'A marketing technique'], correctAnswer: 0 },
      { id: 'w3-pre-4', text: 'The Fourier Transform helps us:', options: ['Build better hardware', 'Decompose a signal into its frequency components', 'Increase the sampling rate', 'Remove the need for sensors'], correctAnswer: 1 },
      { id: 'w3-pre-5', text: 'Why is filtering necessary for biosignals?', options: ['To make the data look prettier', 'To separate the physiological signal from noise and artifacts', 'To increase the file size', 'It is not necessary'], correctAnswer: 1 },
      { id: 'w3-pre-6', text: 'A high-pass filter would be useful for:', options: ['Removing baseline drift from an ECG signal', 'Removing the heartbeat from ECG data', 'Amplifying all components equally', 'Compressing the data'], correctAnswer: 0 },
      { id: 'w3-pre-7', text: 'What happens if you apply too aggressive a filter?', options: ['The data becomes perfectly clean', 'You can lose important features of the actual signal', 'Nothing changes', 'The sensor breaks'], correctAnswer: 1 },
      { id: 'w3-pre-8', text: 'Sampling rate affects signal quality because:', options: ['Higher rates use less memory', 'A rate too low can miss fast signal changes (aliasing)', 'The rate does not matter for signal quality', 'Lower rates give cleaner signals'], correctAnswer: 1 },
      { id: 'w3-pre-9', text: 'Which frequency range contains the heart rate signal?', options: ['0-0.01 Hz', '0.5-4 Hz (roughly 30-240 bpm)', '50-100 Hz', '1000-5000 Hz'], correctAnswer: 1 },
      { id: 'w3-pre-10', text: 'What is aliasing?', options: ['Using a fake name for a sensor', 'A distortion that occurs when the sampling rate is too low for the signal', 'A type of filter', 'An amplification technique'], correctAnswer: 1 },
    ],
    inStudio: [
      { id: 'w3-in-1', text: 'What is the purpose of a band-pass filter?', options: ['To block all frequencies', 'To allow only a specific range of frequencies through', 'To amplify noise', 'To convert analog to digital'], correctAnswer: 1 },
      { id: 'w3-in-2', text: 'What determines the cutoff frequency of a filter?', options: ['The color of the wires', 'The component values (resistor and capacitor) in the filter circuit', 'The sampling rate only', 'The length of the data'], correctAnswer: 1 },
      { id: 'w3-in-3', text: 'In a moving average filter, what happens when the window size increases?', options: ['The output becomes noisier', 'The output becomes smoother but responds more slowly to changes', 'Nothing changes', 'The signal frequency increases'], correctAnswer: 1 },
      { id: 'w3-in-4', text: 'What is the difference between FIR and IIR filters?', options: ['They are identical', 'FIR uses only input values; IIR also uses previous output values (feedback)', 'FIR is always better', 'IIR cannot be implemented digitally'], correctAnswer: 1 },
      { id: 'w3-in-5', text: 'Why does 50/60 Hz noise appear in biosignal recordings?', options: ['The body generates this frequency', 'Power line electromagnetic interference couples into the measurement', 'The sensor resonates at that frequency', 'It is caused by breathing'], correctAnswer: 1 },
      { id: 'w3-in-6', text: 'What is a notch filter designed to do?', options: ['Remove all frequencies', 'Remove a very narrow band of frequencies (e.g., 50/60 Hz power line noise)', 'Amplify a specific frequency', 'Convert time-domain to frequency-domain'], correctAnswer: 1 },
      { id: 'w3-in-7', text: 'What does the magnitude of a peak in a frequency spectrum indicate?', options: ['The phase of the signal', 'The strength or amplitude of that frequency component in the signal', 'The duration of the signal', 'The sampling rate used'], correctAnswer: 1 },
      { id: 'w3-in-8', text: 'What is baseline wander in an ECG signal?', options: ['The patient walking around', 'A slow, low-frequency drift in the signal baseline caused by breathing or movement', 'A type of arrhythmia', 'A sensor malfunction'], correctAnswer: 1 },
      { id: 'w3-in-9', text: 'Why is zero-phase filtering desirable for signal analysis?', options: ['It is faster to compute', 'It does not introduce time delay (phase shift) in the filtered signal', 'It removes more noise', 'It works without a computer'], correctAnswer: 1 },
      { id: 'w3-in-10', text: 'What is signal-to-noise ratio (SNR)?', options: ['The size of the sensor', 'The ratio of desired signal power to unwanted noise power', 'The number of signals measured', 'The sampling rate divided by filter order'], correctAnswer: 1 },
    ],
    postStudio: [
      { id: 'w3-post-1', text: 'In the lab, which filter most effectively cleaned the pulse sensor data?', options: ['No filter at all', 'Low-pass filter with appropriate cutoff', 'High-pass filter at 100 Hz', 'Removing all data points'], correctAnswer: 1 },
      { id: 'w3-post-2', text: 'What effect did increasing the moving average window size have?', options: ['Made the signal noisier', 'Made the signal smoother but introduced more delay', 'Had no effect', 'Increased the frequency of the signal'], correctAnswer: 1 },
      { id: 'w3-post-3', text: 'How did the filtered signal compare visually to the raw signal?', options: ['They looked identical', 'The filtered signal showed clearer peaks with less random variation', 'The filtered signal was completely flat', 'The raw signal was cleaner'], correctAnswer: 1 },
      { id: 'w3-post-4', text: 'What is the trade-off between filter aggressiveness and signal fidelity?', options: ['No trade-off exists', 'More aggressive filtering removes more noise but can also distort the true signal', 'More aggressive filtering always improves results', 'Less aggressive filtering removes more noise'], correctAnswer: 1 },
      { id: 'w3-post-5', text: 'At what cutoff frequency did you get the best results for heart rate data?', options: ['0.01 Hz', 'Around 5-15 Hz for low-pass', '500 Hz', '10000 Hz'], correctAnswer: 1 },
      { id: 'w3-post-6', text: 'What caused the most noise in your raw sensor data?', options: ['The room temperature', 'Movement artifacts and electrical interference', 'Too much light', 'The programming language'], correctAnswer: 1 },
      { id: 'w3-post-7', text: 'In the frequency domain view, what did the noise look like?', options: ['A single sharp peak', 'Energy spread across many high frequencies', 'No visible components', 'A perfect sine wave'], correctAnswer: 1 },
      { id: 'w3-post-8', text: 'Why is it important to compare filtered vs. raw data before choosing a filter?', options: ['To make your report longer', 'To verify the filter removes noise without destroying the signal of interest', 'Comparison is unnecessary', 'To satisfy the lab requirements only'], correctAnswer: 1 },
      { id: 'w3-post-9', text: 'How does real-time filtering differ from offline filtering?', options: ['There is no difference', 'Real-time filtering must process data as it arrives, with latency constraints', 'Offline filtering is always worse', 'Real-time filtering does not use math'], correctAnswer: 1 },
      { id: 'w3-post-10', text: 'What key insight did you gain about the relationship between noise and useful signal?', options: ['They are completely independent', 'They often overlap in frequency, making perfect separation impossible', 'Noise never exists in real measurements', 'The useful signal is always louder than noise'], correctAnswer: 1 },
    ],
  },

  /* ── Week 4: Designing for the Human Body ── */
  4: {
    preStudio: [
      { id: 'w4-pre-1', text: 'What is ergonomics?', options: ['The study of workplace aesthetics', 'The science of designing products that fit the human body and its movements', 'A type of exercise', 'A marketing strategy'], correctAnswer: 1 },
      { id: 'w4-pre-2', text: 'Why is material selection critical for wearables?', options: ['Only for cost reasons', 'Materials affect comfort, skin reactions, durability, and signal quality', 'All materials work equally well on skin', 'Material choice is purely aesthetic'], correctAnswer: 1 },
      { id: 'w4-pre-3', text: 'What does IP67 rating mean for a wearable?', options: ['It costs $67', 'It is dust-tight and can withstand immersion in water up to 1 meter', 'It has 67 features', 'It weighs 67 grams'], correctAnswer: 1 },
      { id: 'w4-pre-4', text: 'Which body location would be most suitable for continuous heart rate monitoring?', options: ['Ankle', 'Wrist or chest', 'Top of the head', 'Lower back'], correctAnswer: 1 },
      { id: 'w4-pre-5', text: 'What is the most common complaint users have about wearable devices?', options: ['Too many features', 'Discomfort during extended wear', 'Too lightweight', 'Too accurate'], correctAnswer: 1 },
      { id: 'w4-pre-6', text: 'A form factor refers to:', options: ['The mathematical formula used', 'The physical size, shape, and layout of a device', 'The number of sensors', 'The software interface'], correctAnswer: 1 },
      { id: 'w4-pre-7', text: 'Why should wearable designers consider skin sensitivity?', options: ['Only for marketing purposes', 'Some materials and adhesives can cause allergic reactions or irritation', 'Skin sensitivity does not affect wearables', 'To make the device more expensive'], correctAnswer: 1 },
      { id: 'w4-pre-8', text: 'What is the benefit of modular wearable design?', options: ['It looks more futuristic', 'Components can be replaced, upgraded, or customized independently', 'It is always cheaper', 'Modular design is not used in wearables'], correctAnswer: 1 },
      { id: 'w4-pre-9', text: 'What role does weight play in wearable design?', options: ['Heavier is always better for accuracy', 'A lighter device generally improves comfort and user compliance', 'Weight does not matter', 'Users prefer the heaviest option'], correctAnswer: 1 },
      { id: 'w4-pre-10', text: 'How does form factor affect sensor accuracy?', options: ['It does not affect accuracy', 'The shape and fit determine how consistently the sensor contacts the body', 'Smaller devices are always more accurate', 'Form factor only matters for fashion'], correctAnswer: 1 },
    ],
    inStudio: [
      { id: 'w4-in-1', text: 'What is the primary purpose of an enclosure for a wearable device?', options: ['To make it more expensive', 'To protect components, ensure comfort, and maintain sensor contact', 'To add weight', 'Purely decorative'], correctAnswer: 1 },
      { id: 'w4-in-2', text: 'Which material property is most critical for a wearable band that touches skin?', options: ['Electrical conductivity', 'Hypoallergenic and breathable', 'Maximum rigidity', 'High thermal conductivity'], correctAnswer: 1 },
      { id: 'w4-in-3', text: 'What is a contact pressure issue in wearable design?', options: ['The device is too light', 'Too much or too little force between sensor and skin affects signal quality and comfort', 'The battery is pressing on components', 'The screen is too sensitive'], correctAnswer: 1 },
      { id: 'w4-in-4', text: 'Why is the inside surface of a commercial fitness tracker often slightly curved?', options: ['Manufacturing defect', 'To conform to the wrist shape and maintain consistent sensor-skin contact', 'To reduce material cost', 'It is always flat'], correctAnswer: 1 },
      { id: 'w4-in-5', text: 'What does "anthropometric data" help wearable designers with?', options: ['Choosing color schemes', 'Understanding the range of human body dimensions to design for diverse users', 'Programming the microcontroller', 'Selecting the battery type'], correctAnswer: 1 },
      { id: 'w4-in-6', text: 'Which rapid prototyping method is best for testing wearable enclosure fit?', options: ['Metal casting', '3D printing with flexible filament', 'Glass blowing', 'Paper folding only'], correctAnswer: 1 },
      { id: 'w4-in-7', text: 'What is the purpose of a sweat channel in wearable design?', options: ['To collect sweat for analysis', 'To allow moisture to escape and prevent skin irritation under the device', 'To cool the processor', 'To increase weight'], correctAnswer: 1 },
      { id: 'w4-in-8', text: 'How does button placement affect wearable usability?', options: ['Button placement does not matter', 'Poorly placed buttons lead to accidental presses or difficulty accessing functions', 'Buttons should always be on the back', 'More buttons is always better'], correctAnswer: 1 },
      { id: 'w4-in-9', text: 'What is the difference between a rigid and flexible PCB for wearables?', options: ['No difference', 'Flexible PCBs can conform to curved body surfaces, enabling slimmer designs', 'Rigid PCBs are always smaller', 'Flexible PCBs cannot carry signals'], correctAnswer: 1 },
      { id: 'w4-in-10', text: 'Why do commercial wearables often use optical heart rate sensors on the back?', options: ['The back is more visible', 'The underside maintains consistent contact with skin and is less affected by ambient light', 'It is cheaper to manufacture', 'Users prefer seeing the sensor'], correctAnswer: 1 },
    ],
    postStudio: [
      { id: 'w4-post-1', text: 'In the tear-down, what surprised you most about the internal design of the wearable?', options: ['How simple the circuitry was', 'How tightly everything was packed and optimized for the form factor', 'There was nothing inside', 'It was identical to a phone'], correctAnswer: 1 },
      { id: 'w4-post-2', text: 'Which of your three sketch concepts best balances comfort and sensor contact?', options: ['The bulkiest design for maximum sensors', 'The concept that maintains secure skin contact while minimizing weight and profile', 'The smallest possible design regardless of fit', 'All three were equally effective'], correctAnswer: 1 },
      { id: 'w4-post-3', text: 'What feedback from peers was most valuable for your design?', options: ['Color preferences', 'Practical concerns about fit, comfort, and daily usability', 'Font choices for the display', 'Price suggestions'], correctAnswer: 1 },
      { id: 'w4-post-4', text: 'What material considerations affect long-term wearability?', options: ['Only the color', 'Breathability, hypoallergenic properties, and flexibility', 'The cost of materials only', 'No material considerations matter'], correctAnswer: 1 },
      { id: 'w4-post-5', text: 'How does wrist circumference variation affect a band-style wearable?', options: ['It does not affect anything', 'The band must accommodate different sizes while maintaining sensor contact', 'Everyone has the same wrist size', 'Bands do not need adjustment'], correctAnswer: 1 },
      { id: 'w4-post-6', text: 'What did the tear-down reveal about how the commercial device manages heat?', options: ['It generates no heat', 'Strategic ventilation, material choice, and component placement for thermal management', 'It uses a fan', 'Heat management was not considered'], correctAnswer: 1 },
      { id: 'w4-post-7', text: 'Why is user testing important before finalizing a wearable design?', options: ['It is not important', 'Real users reveal comfort issues and use cases that designers may not anticipate', 'Only for regulatory compliance', 'To increase the price'], correctAnswer: 1 },
      { id: 'w4-post-8', text: 'What is the biggest trade-off in wearable form factor design?', options: ['Color vs. shape', 'Size/comfort vs. functionality/sensor quality', 'Speed vs. accuracy', 'Cost vs. brand recognition'], correctAnswer: 1 },
      { id: 'w4-post-9', text: 'How did sketching three different concepts help your design process?', options: ['It did not help', 'It forced exploration of different approaches before committing to one direction', 'It was a waste of time', 'Only the first sketch mattered'], correctAnswer: 1 },
      { id: 'w4-post-10', text: 'What makes your chosen design direction better suited for your target signal?', options: ['It is the cheapest option', 'It optimizes sensor placement and skin contact for the specific biosignal I am measuring', 'It is the most colorful', 'All designs work equally for all signals'], correctAnswer: 1 },
    ],
  },

  /* ── Week 5: Prototype v1 — First Build ── */
  5: {
    preStudio: [
      { id: 'w5-pre-1', text: 'What is the primary goal of a first prototype (v1)?', options: ['A polished, market-ready product', 'To test core functionality and validate the concept', 'To impress investors', 'To create marketing materials'], correctAnswer: 1 },
      { id: 'w5-pre-2', text: 'What does MVP stand for in prototyping?', options: ['Maximum Value Product', 'Minimum Viable Product', 'Most Valuable Prototype', 'Main Version Project'], correctAnswer: 1 },
      { id: 'w5-pre-3', text: 'Why is it better to start with one sensor rather than many?', options: ['Sensors are expensive', 'Reducing complexity helps isolate issues and validate core functionality first', 'Multiple sensors never work', 'One sensor is always more accurate'], correctAnswer: 1 },
      { id: 'w5-pre-4', text: 'What is firmware?', options: ['The physical casing of a device', 'Software programmed directly onto a microcontroller to control hardware', 'A type of sensor', 'The user manual'], correctAnswer: 1 },
      { id: 'w5-pre-5', text: 'What should you prioritize in a v1 prototype?', options: ['Aesthetics', 'Core sensing functionality and reliable data collection', 'Battery life optimization', 'Wireless connectivity'], correctAnswer: 1 },
      { id: 'w5-pre-6', text: 'What is the value of rapid prototyping?', options: ['It skips testing entirely', 'It allows you to learn from failures quickly and iterate', 'It guarantees a perfect product', 'It reduces the need for user feedback'], correctAnswer: 1 },
      { id: 'w5-pre-7', text: 'When should you start worrying about enclosure design?', options: ['Before any circuit design', 'After core functionality is validated', 'Never', 'Only for the final product'], correctAnswer: 1 },
      { id: 'w5-pre-8', text: 'What is the biggest risk when assembling a prototype for the first time?', options: ['Running out of ideas', 'Wiring errors, loose connections, or component damage', 'The code being too short', 'Having too many features'], correctAnswer: 1 },
      { id: 'w5-pre-9', text: 'Why is data logging important in a prototype?', options: ['To use up storage space', 'To capture measurements for later analysis and validation', 'To slow down the device', 'It is not important'], correctAnswer: 1 },
      { id: 'w5-pre-10', text: 'What makes peer feedback valuable at the prototype stage?', options: ['Peers are always right', 'Fresh eyes can spot usability issues and assumptions you missed', 'Feedback is not valuable at this stage', 'Only experts should give feedback'], correctAnswer: 1 },
    ],
    inStudio: [
      { id: 'w5-in-1', text: 'What is the first thing you should verify after assembling a prototype?', options: ['The color scheme', 'Power supply connections and that no shorts exist', 'The marketing plan', 'The user manual'], correctAnswer: 1 },
      { id: 'w5-in-2', text: 'What does "smoke test" mean in prototyping?', options: ['Checking if the device literally smokes', 'A quick initial power-on test to verify nothing is fundamentally wrong', 'Testing in smoky environments', 'A fire safety check'], correctAnswer: 1 },
      { id: 'w5-in-3', text: 'Why should firmware include a heartbeat indicator (blinking LED)?', options: ['For decoration', 'To confirm the microcontroller is running and not frozen', 'To drain the battery faster', 'It is not useful'], correctAnswer: 1 },
      { id: 'w5-in-4', text: 'What is the benefit of timestamping each data reading in firmware?', options: ['It uses more memory', 'It enables accurate timing analysis and synchronization with other data', 'It slows down sampling', 'Timestamps are not needed'], correctAnswer: 1 },
      { id: 'w5-in-5', text: 'What should you do when your prototype gives no sensor readings?', options: ['Rewrite all code from scratch', 'Systematically check: power, wiring, sensor, code, serial connection', 'Buy a new sensor immediately', 'The project has failed'], correctAnswer: 1 },
      { id: 'w5-in-6', text: 'Why is it important to test your prototype on different people?', options: ['To get more social media followers', 'Body variation (skin tone, hair, wrist size) affects sensor performance differently', 'It is not important', 'Only the designer needs to test it'], correctAnswer: 1 },
      { id: 'w5-in-7', text: 'What is a common cause of intermittent data dropouts in prototypes?', options: ['Software bugs only', 'Loose wire connections or poor solder joints', 'The room temperature', 'Using the wrong programming language'], correctAnswer: 1 },
      { id: 'w5-in-8', text: 'How should you secure loose wires on a wearable prototype?', options: ['Leave them loose for flexibility', 'Use strain relief, cable ties, or hot glue to prevent disconnection during movement', 'Tape over the entire device', 'Wires should not be used'], correctAnswer: 1 },
      { id: 'w5-in-9', text: 'What data format is best for logging sensor readings to an SD card?', options: ['JPEG', 'CSV (comma-separated values) for easy analysis', 'MP3', 'Encrypted binary only'], correctAnswer: 1 },
      { id: 'w5-in-10', text: 'When giving peer feedback on a prototype, what should you focus on?', options: ['Only aesthetics', 'Functionality, comfort, data quality, and potential improvements', 'Personal preferences for colors', 'How expensive the components look'], correctAnswer: 1 },
    ],
    postStudio: [
      { id: 'w5-post-1', text: 'What was the most challenging part of assembling your prototype?', options: ['Choosing a color scheme', 'Getting reliable sensor contact and stable data readings', 'The device was too small to see', 'Nothing was challenging'], correctAnswer: 1 },
      { id: 'w5-post-2', text: 'How did your prototype data compare to the raw data from Week 2?', options: ['Identical in every way', 'The wearable form factor introduced new noise and artifacts', 'My prototype did not collect any data', 'Week 2 data was noisier'], correctAnswer: 1 },
      { id: 'w5-post-3', text: 'What did you learn from your peer feedback session?', options: ['Nothing useful', 'Practical improvements for fit, usability, or data quality I had not considered', 'My prototype was perfect', 'Peers could not understand the device'], correctAnswer: 1 },
      { id: 'w5-post-4', text: 'If you could change one thing about your v1 prototype, what would it be?', options: ['The programming language', 'The sensor placement or physical form for better signal quality', 'The color of the wires', 'The name of the project'], correctAnswer: 1 },
      { id: 'w5-post-5', text: 'Did your firmware successfully log data? What issues arose?', options: ['It worked perfectly with no issues', 'Timing issues, buffer overflows, or inconsistent sampling rates were common challenges', 'Firmware was not needed', 'The data was automatically perfect'], correctAnswer: 1 },
      { id: 'w5-post-6', text: 'How does wearing the prototype compare to holding a sensor on a breadboard?', options: ['No difference at all', 'The wearable has more motion artifacts but tests real-world usage conditions', 'The breadboard was less stable', 'Wearables cannot collect data'], correctAnswer: 1 },
      { id: 'w5-post-7', text: 'What is the value of creating a demo video of your prototype?', options: ['To post on social media', 'To document the current state, communicate your work, and track progress', 'Videos are not useful in engineering', 'Only for grading purposes'], correctAnswer: 1 },
      { id: 'w5-post-8', text: 'What surprised you about going from individual components to an integrated prototype?', options: ['Everything worked on the first try', 'Integration introduces new problems that did not exist when testing components separately', 'Nothing changed', 'It was simpler than using components alone'], correctAnswer: 1 },
      { id: 'w5-post-9', text: 'How reliable was your sensor reading over a 5-minute continuous test?', options: ['Perfectly stable the entire time', 'Some drift, dropouts, or inconsistencies appeared over time', 'I did not test for that long', 'The sensor stopped working after 10 seconds'], correctAnswer: 1 },
      { id: 'w5-post-10', text: 'What is the single most important improvement for your v2 prototype?', options: ['A better logo', 'Improved sensor stability, data quality, or form factor based on testing results', 'More LEDs', 'A bigger battery without other changes'], correctAnswer: 1 },
    ],
  },

  /* ── Week 6: From Data to Insight ── */
  6: {
    preStudio: [
      { id: 'w6-pre-1', text: 'What is the difference between raw data and an insight?', options: ['There is no difference', 'Raw data is unprocessed numbers; an insight is a meaningful interpretation that guides decisions', 'Raw data is always wrong', 'Insights do not come from data'], correctAnswer: 1 },
      { id: 'w6-pre-2', text: 'What makes a health data dashboard effective?', options: ['Using as many colors as possible', 'Clear visualization of key metrics with context and actionable information', 'Showing all raw data at once', 'Having the most charts'], correctAnswer: 1 },
      { id: 'w6-pre-3', text: 'What is a threshold alert in health monitoring?', options: ['A sound when the battery is low', 'A notification triggered when a measurement exceeds a predefined limit', 'An alert when the device is removed', 'A reminder to charge the device'], correctAnswer: 1 },
      { id: 'w6-pre-4', text: 'Why is context important when displaying health data?', options: ['It is not important', 'Numbers without context (like normal ranges or trends) can be misleading or meaningless', 'Context makes the screen busier', 'Only doctors need context'], correctAnswer: 1 },
      { id: 'w6-pre-5', text: 'What is data aggregation?', options: ['Collecting as much data as possible', 'Combining multiple data points into summary statistics like averages or trends', 'Deleting old data', 'Transferring data between devices'], correctAnswer: 1 },
      { id: 'w6-pre-6', text: 'What is the role of visualization in making health data useful?', options: ['Purely decorative', 'It transforms abstract numbers into patterns humans can quickly understand', 'Visualization is unnecessary for health data', 'It increases file size'], correctAnswer: 1 },
      { id: 'w6-pre-7', text: 'Why might too many alerts be harmful?', options: ['Alerts are always helpful', 'Alert fatigue causes users to ignore important notifications', 'Too many alerts save battery', 'There is no such thing as too many alerts'], correctAnswer: 1 },
      { id: 'w6-pre-8', text: 'What health metric could be derived from heart rate variability (HRV)?', options: ['Height', 'Stress level and autonomic nervous system balance', 'Blood type', 'Bone density'], correctAnswer: 1 },
      { id: 'w6-pre-9', text: 'What is a real-time dashboard?', options: ['A dashboard updated once a year', 'A display that updates continuously as new data arrives', 'A static report', 'A printed chart'], correctAnswer: 1 },
      { id: 'w6-pre-10', text: 'What ethical concern arises from continuous health monitoring?', options: ['Devices use too much electricity', 'Privacy risks from sensitive health data being collected, stored, and potentially shared', 'The device might be too comfortable', 'No ethical concerns exist'], correctAnswer: 1 },
    ],
    inStudio: [
      { id: 'w6-in-1', text: 'What is the purpose of a moving average in a real-time dashboard?', options: ['To make the graph look smoother aesthetically', 'To reduce noise and show underlying trends in the data stream', 'To increase the data rate', 'To compress the data for storage'], correctAnswer: 1 },
      { id: 'w6-in-2', text: 'What type of chart is best for showing heart rate over time?', options: ['Pie chart', 'Line chart with time on the x-axis', 'Bar chart', 'Scatter plot without axes'], correctAnswer: 1 },
      { id: 'w6-in-3', text: 'What is a normal resting heart rate zone for display purposes?', options: ['10–30 bpm', '60–100 bpm', '150–200 bpm', '200–250 bpm'], correctAnswer: 1 },
      { id: 'w6-in-4', text: 'Why should a dashboard show both current value AND trend?', options: ['To fill more screen space', 'Current value gives instant status; trend reveals whether things are improving or worsening', 'Trends are not useful', 'Current values are not useful'], correctAnswer: 1 },
      { id: 'w6-in-5', text: 'What is the risk of setting alert thresholds too sensitive?', options: ['No risk at all', 'Too many false alarms leading to alert fatigue and user distrust', 'Better safety always', 'The device uses less battery'], correctAnswer: 1 },
      { id: 'w6-in-6', text: 'What is data minimization in the context of health wearables?', options: ['Using the smallest sensor', 'Collecting only the data necessary for the intended purpose, nothing more', 'Minimizing the display size', 'Reducing battery usage'], correctAnswer: 1 },
      { id: 'w6-in-7', text: 'How should a wearable handle an anomalous reading (e.g., heart rate of 250 bpm)?', options: ['Display it immediately as an emergency', 'Flag it, verify with additional readings before alerting, as it may be an artifact', 'Ignore it completely', 'Shut down the device'], correctAnswer: 1 },
      { id: 'w6-in-8', text: 'What is the difference between real-time and batch data processing?', options: ['No difference', 'Real-time processes each reading as it arrives; batch collects data then processes it later', 'Batch is always faster', 'Real-time does not use algorithms'], correctAnswer: 1 },
      { id: 'w6-in-9', text: 'Why is color coding important in health dashboards?', options: ['Purely decorative', 'Color provides instant visual cues: green for normal, yellow for caution, red for alert', 'Colors are distracting', 'All data should be the same color'], correctAnswer: 1 },
      { id: 'w6-in-10', text: 'What does informed consent mean for wearable health data?', options: ['The user agrees without reading anything', 'The user understands what data is collected, how it is used, and explicitly agrees', 'Consent is not needed for health data', 'Only doctors can provide consent'], correctAnswer: 1 },
    ],
    postStudio: [
      { id: 'w6-post-1', text: 'How did building a dashboard change your understanding of the data?', options: ['It did not change anything', 'Visualizing trends and patterns revealed insights not obvious from raw numbers', 'The dashboard made the data worse', 'I could not build a dashboard'], correctAnswer: 1 },
      { id: 'w6-post-2', text: 'What threshold values did you choose for alerts, and why?', options: ['Random values', 'Values based on clinical guidelines or observed patterns in my data', 'The highest possible values', 'I did not set any thresholds'], correctAnswer: 1 },
      { id: 'w6-post-3', text: 'What is the risk of a false positive alert in health monitoring?', options: ['No risk at all', 'Unnecessary anxiety for the user and reduced trust in the device', 'False positives are always helpful', 'They improve device accuracy'], correctAnswer: 1 },
      { id: 'w6-post-4', text: 'How did the ethics discussion change your view on health data privacy?', options: ['It did not change my view', 'I realized the importance of data minimization and user control over their information', 'Privacy is not relevant to wearables', 'I think all data should be public'], correctAnswer: 1 },
      { id: 'w6-post-5', text: 'What is the most important metric to show on a wearable health dashboard?', options: ['Battery percentage', 'The metric most relevant to the user\'s health goal, with trend and context', 'All possible metrics simultaneously', 'The current time'], correctAnswer: 1 },
      { id: 'w6-post-6', text: 'What annotation technique best helped convey insights on your dashboard?', options: ['No annotations needed', 'Highlighted zones, trend lines, and contextual labels explaining what values mean', 'More raw numbers', 'Removing all labels'], correctAnswer: 1 },
      { id: 'w6-post-7', text: 'How should a wearable handle data when it cannot connect to a phone or server?', options: ['Delete all data immediately', 'Store data locally and sync when connection is restored', 'Stop collecting data', 'Alert the user constantly'], correctAnswer: 1 },
      { id: 'w6-post-8', text: 'What is the difference between absolute values and trends in health data?', options: ['No difference', 'Absolute values show a snapshot; trends show direction of change over time', 'Trends are less accurate', 'Absolute values are always more useful'], correctAnswer: 1 },
      { id: 'w6-post-9', text: 'Who should have access to health data collected by a wearable?', options: ['Everyone', 'The user primarily, with explicit consent for any sharing', 'Only the device manufacturer', 'The government'], correctAnswer: 1 },
      { id: 'w6-post-10', text: 'What did you learn about turning raw biosignal data into actionable health insights?', options: ['Raw data is already actionable', 'Interpretation requires domain knowledge, context, and careful threshold selection', 'Insights are always obvious from raw data', 'Software handles this automatically without human input'], correctAnswer: 1 },
    ],
  },

  /* ── Week 7: Testing, Accuracy & Limitations ── */
  7: {
    preStudio: [
      { id: 'w7-pre-1', text: 'What does "validation" mean for a wearable device?', options: ['Checking if the device looks good', 'Confirming that the device measurements are accurate compared to a known reference', 'Validating the user\'s identity', 'Checking the warranty'], correctAnswer: 1 },
      { id: 'w7-pre-2', text: 'What is a reference device in validation testing?', options: ['The most expensive device available', 'A trusted, calibrated instrument that provides known-accurate measurements', 'Any other wearable', 'The device being tested'], correctAnswer: 1 },
      { id: 'w7-pre-3', text: 'What is the difference between accuracy and precision?', options: ['They mean the same thing', 'Accuracy is closeness to the true value; precision is consistency of repeated measurements', 'Precision is always more important', 'Accuracy is about speed'], correctAnswer: 1 },
      { id: 'w7-pre-4', text: 'What is a Bland-Altman plot used for?', options: ['Designing circuits', 'Comparing two measurement methods to see if they agree', 'Filtering noise', 'Programming microcontrollers'], correctAnswer: 1 },
      { id: 'w7-pre-5', text: 'Why do wearable devices often perform worse during physical activity?', options: ['The battery drains faster', 'Motion creates artifacts and changes sensor-skin contact', 'The algorithms are designed for rest only', 'Activity does not affect device performance'], correctAnswer: 1 },
      { id: 'w7-pre-6', text: 'What is an edge case in device testing?', options: ['Testing at the edge of a table', 'An unusual or extreme condition that may cause the device to fail', 'The most common use scenario', 'Testing the device edges physically'], correctAnswer: 1 },
      { id: 'w7-pre-7', text: 'What role does skin tone play in optical sensor accuracy?', options: ['No role at all', 'Darker skin tones can affect light absorption, potentially reducing optical sensor accuracy', 'Lighter skin always gives wrong readings', 'Skin tone only affects the device color'], correctAnswer: 1 },
      { id: 'w7-pre-8', text: 'What does "mean absolute error" measure?', options: ['The largest single error', 'The average magnitude of errors between measured and reference values', 'The smallest error possible', 'The error in the device name'], correctAnswer: 1 },
      { id: 'w7-pre-9', text: 'Why is it important to test in real-world conditions, not just the lab?', options: ['Labs are always better for testing', 'Real-world conditions (movement, sweat, temperature) expose issues that controlled labs do not', 'Real-world testing is not useful', 'Labs simulate all conditions perfectly'], correctAnswer: 1 },
      { id: 'w7-pre-10', text: 'What should you do when your device gives inaccurate readings?', options: ['Ignore the readings and ship the product', 'Identify the source of error and determine if it can be corrected or must be documented', 'Blame the reference device', 'Stop the project'], correctAnswer: 1 },
    ],
    inStudio: [
      { id: 'w7-in-1', text: 'What is a gold standard measurement in device validation?', options: ['A measurement made with gold electrodes', 'The most accurate and accepted reference method for a given measurement', 'The most expensive device available', 'A measurement that gives perfect results'], correctAnswer: 1 },
      { id: 'w7-in-2', text: 'What statistical measure tells you the average error magnitude?', options: ['Standard deviation', 'Mean absolute error (MAE)', 'Median', 'Mode'], correctAnswer: 1 },
      { id: 'w7-in-3', text: 'Why should you test your device at multiple activity levels?', options: ['To extend testing time', 'Different activities create different noise and artifact conditions', 'One activity level is sufficient', 'Activity does not affect sensor readings'], correctAnswer: 1 },
      { id: 'w7-in-4', text: 'What does a systematic error (bias) in your device indicate?', options: ['Random noise problems', 'The device consistently reads too high or too low, suggesting a calibration issue', 'The device is broken', 'Perfect accuracy'], correctAnswer: 1 },
      { id: 'w7-in-5', text: 'What is the purpose of a test protocol document?', options: ['To make the project longer', 'To ensure testing is consistent, reproducible, and covers all relevant conditions', 'It is optional and not useful', 'Only for regulatory submission'], correctAnswer: 1 },
      { id: 'w7-in-6', text: 'How does sweat affect optical sensor readings?', options: ['It improves readings', 'It can scatter light and create an inconsistent optical interface', 'It has no effect', 'It blocks all light completely'], correctAnswer: 1 },
      { id: 'w7-in-7', text: 'What is a correlation coefficient of 0.95 between your device and a reference?', options: ['Very poor agreement', 'Very strong linear agreement between the two measurements', 'No relationship', 'Exact match'], correctAnswer: 1 },
      { id: 'w7-in-8', text: 'Why is it important to report your device limitations honestly?', options: ['It makes the project look bad', 'Users and clinicians need to know when the device can and cannot be trusted', 'Limitations should be hidden', 'Perfect devices have no limitations'], correctAnswer: 1 },
      { id: 'w7-in-9', text: 'What is the difference between a Type I and Type II error in alert systems?', options: ['They are the same thing', 'Type I is a false alarm; Type II is a missed detection', 'Type I is always worse', 'Type II is a false alarm'], correctAnswer: 1 },
      { id: 'w7-in-10', text: 'What is root mean square error (RMSE) and why is it useful?', options: ['A type of filter', 'A measure of prediction error that penalizes larger errors more heavily', 'The square root of the sensor size', 'A circuit component'], correctAnswer: 1 },
    ],
    postStudio: [
      { id: 'w7-post-1', text: 'How did your device compare to the reference device?', options: ['They were perfectly identical', 'My device showed some systematic offset and increased variability under certain conditions', 'I did not compare them', 'The reference device was less accurate'], correctAnswer: 1 },
      { id: 'w7-post-2', text: 'What was the largest source of error in your device?', options: ['The programming language', 'Motion artifacts or inconsistent sensor-skin contact', 'The color of the device', 'No errors were found'], correctAnswer: 1 },
      { id: 'w7-post-3', text: 'How did stress testing (motion, heat, sweat) affect your readings?', options: ['No effect at all', 'Introduced significant noise, dropouts, or offset errors', 'Improved accuracy', 'I did not perform stress tests'], correctAnswer: 1 },
      { id: 'w7-post-4', text: 'What error margin is acceptable for your wearable\'s intended use?', options: ['Zero error is required', 'Depends on the application — fitness tracking tolerates more error than medical diagnostics', 'Any error is acceptable', 'Error margins do not matter'], correctAnswer: 1 },
      { id: 'w7-post-5', text: 'What did the Bland-Altman analysis reveal about your device?', options: ['Perfect agreement with the reference', 'The degree and pattern of disagreement between your device and the reference', 'Nothing useful', 'I did not do this analysis'], correctAnswer: 1 },
      { id: 'w7-post-6', text: 'Which edge case caused the worst performance?', options: ['Normal resting conditions', 'Vigorous movement or poor sensor placement', 'Sitting perfectly still', 'The device performed equally in all conditions'], correctAnswer: 1 },
      { id: 'w7-post-7', text: 'How would you communicate your device\'s limitations to a user?', options: ['I would not mention limitations', 'Clear documentation stating when the device is and is not reliable', 'By using complicated technical jargon', 'By claiming it works perfectly'], correctAnswer: 1 },
      { id: 'w7-post-8', text: 'What is one limitation of your device that you consider acceptable?', options: ['I have no limitations', 'Reduced accuracy during intense physical activity, since my target use case is resting/daily wear', 'The device does not turn on', 'All limitations are unacceptable'], correctAnswer: 1 },
      { id: 'w7-post-9', text: 'What is one limitation that must be fixed before a v2 release?', options: ['The device name', 'A specific failure mode that affects core functionality in the intended use case', 'Nothing needs fixing', 'The color scheme'], correctAnswer: 1 },
      { id: 'w7-post-10', text: 'What did you learn about the gap between lab accuracy and real-world accuracy?', options: ['There is no gap', 'Real-world conditions consistently degrade accuracy, making robust design and honest error reporting essential', 'Lab conditions are always harder', 'The gap does not matter for wearables'], correctAnswer: 1 },
    ],
  },

  /* ── Week 8: Final Presentation & Prototype v2 ── */
  8: {
    preStudio: [
      { id: 'w8-pre-1', text: 'What makes a technical presentation effective?', options: ['Using as many slides as possible', 'Clear storytelling that connects the problem, approach, results, and impact', 'Reading directly from notes', 'Showing only code'], correctAnswer: 1 },
      { id: 'w8-pre-2', text: 'What is the purpose of design documentation?', options: ['To make the project look professional', 'To create a comprehensive record of decisions, rationale, and specifications for future reference', 'Documentation is unnecessary', 'To increase the page count'], correctAnswer: 1 },
      { id: 'w8-pre-3', text: 'What is iteration in the design process?', options: ['Doing the same thing repeatedly without changes', 'Refining a design through cycles of testing, learning, and improvement', 'Starting over from scratch each time', 'Copying another design'], correctAnswer: 1 },
      { id: 'w8-pre-4', text: 'How should you handle negative results in your presentation?', options: ['Hide them completely', 'Present them honestly as learning opportunities that informed your design decisions', 'Blame the equipment', 'Skip the results section'], correctAnswer: 1 },
      { id: 'w8-pre-5', text: 'What is the most important thing to demonstrate in a live demo?', options: ['How fast you can talk', 'That the core functionality works reliably under realistic conditions', 'Every single feature you built', 'How expensive the components were'], correctAnswer: 1 },
      { id: 'w8-pre-6', text: 'Who is the "target user" for your wearable?', options: ['Everyone in the world', 'A specific person or group whose needs and context shaped your design choices', 'Only engineers', 'No one in particular'], correctAnswer: 1 },
      { id: 'w8-pre-7', text: 'What should a v2 prototype improve over v1?', options: ['Only the color', 'Specific issues identified during testing: accuracy, comfort, reliability, or usability', 'Everything at once', 'Nothing — v1 was perfect'], correctAnswer: 1 },
      { id: 'w8-pre-8', text: 'How do you structure a 10-minute technical presentation?', options: ['10 minutes of data tables', 'Problem/motivation (2 min), approach (3 min), results/demo (3 min), reflection/future (2 min)', 'No structure needed', 'Read the report aloud'], correctAnswer: 1 },
      { id: 'w8-pre-9', text: 'Why is peer practice valuable before the final presentation?', options: ['It is not valuable', 'Peers catch unclear explanations, timing issues, and provide fresh audience perspective', 'Only the instructor can give useful feedback', 'It makes you more nervous'], correctAnswer: 1 },
      { id: 'w8-pre-10', text: 'What makes a good design rationale?', options: ['Saying "it just works"', 'Explaining why you made specific choices by referencing data, user needs, and trade-off analysis', 'Using the most technical language possible', 'Copying the rationale from a textbook'], correctAnswer: 1 },
    ],
    inStudio: [
      { id: 'w8-in-1', text: 'What is the most important element of a strong opening in a technical presentation?', options: ['A joke', 'A clear statement of the problem your device solves and why it matters', 'An apology for any mistakes', 'A list of all components used'], correctAnswer: 1 },
      { id: 'w8-in-2', text: 'How should you handle a live demo that fails during the presentation?', options: ['Panic and stop presenting', 'Acknowledge it, show backup data/video, and explain what should have happened', 'Blame the equipment', 'Skip the demo entirely'], correctAnswer: 1 },
      { id: 'w8-in-3', text: 'What should a design rationale document include?', options: ['Only the final design', 'Alternatives considered, selection criteria, trade-offs, and justification for choices made', 'Marketing slogans', 'A list of parts prices'], correctAnswer: 1 },
      { id: 'w8-in-4', text: 'Why is showing your iterative design journey valuable in a presentation?', options: ['To fill time', 'It demonstrates learning, problem-solving, and evidence-based decision making', 'Audiences prefer long presentations', 'It is not valuable'], correctAnswer: 1 },
      { id: 'w8-in-5', text: 'What data should support your claim that the v2 is better than v1?', options: ['Your personal opinion', 'Comparative measurements, error analysis, and user feedback showing measurable improvement', 'The v2 looks newer', 'No data is needed'], correctAnswer: 1 },
      { id: 'w8-in-6', text: 'How do you effectively present test results that show limitations?', options: ['Omit them from the presentation', 'Frame them as learning outcomes and explain how they inform future work', 'Blame external factors', 'Show them quickly and move on'], correctAnswer: 1 },
      { id: 'w8-in-7', text: 'What is a "future work" section meant to convey?', options: ['That the project is unfinished and incomplete', 'That you understand remaining challenges and have a thoughtful plan for continued improvement', 'A list of excuses', 'That you ran out of time'], correctAnswer: 1 },
      { id: 'w8-in-8', text: 'Why should you practice your presentation with a peer before the final?', options: ['To memorize every word', 'To get feedback on clarity, timing, and identify confusing explanations', 'It is not helpful', 'Peers cannot provide useful feedback'], correctAnswer: 1 },
      { id: 'w8-in-9', text: 'What makes a technical poster or slide visually effective?', options: ['Maximum text density', 'Clear hierarchy, minimal text, strong visuals, and key data highlighted', 'Many different fonts and colors', 'No images, only text'], correctAnswer: 1 },
      { id: 'w8-in-10', text: 'How should you respond to a challenging question from the panel?', options: ['Get defensive', 'Listen carefully, acknowledge the point, and respond with evidence or honest reflection', 'Ignore the question', 'Redirect to a different topic'], correctAnswer: 1 },
    ],
    postStudio: [
      { id: 'w8-post-1', text: 'What was the most impactful improvement in your v2 prototype?', options: ['A new logo', 'The change that most improved core functionality or user experience based on testing data', 'No improvements were made', 'Adding more features without testing'], correctAnswer: 1 },
      { id: 'w8-post-2', text: 'How did the panel respond to your presentation?', options: ['They were not paying attention', 'They provided specific technical feedback and asked probing questions about design choices', 'They had no comments', 'I did not present'], correctAnswer: 1 },
      { id: 'w8-post-3', text: 'What was the biggest lesson from this 8-week studio?', options: ['Wearables are too hard to build', 'Iterative design with testing and feedback is essential for building effective devices', 'The first prototype is always the best', 'Theory alone is sufficient'], correctAnswer: 1 },
      { id: 'w8-post-4', text: 'If you had 8 more weeks, what would be your top priority?', options: ['Starting a completely different project', 'Addressing the remaining limitations identified in testing and expanding to real-user trials', 'Making it look prettier', 'Nothing — the project is complete'], correctAnswer: 1 },
      { id: 'w8-post-5', text: 'What skill did you develop most during this studio?', options: ['Memorizing facts', 'The ability to integrate hardware, software, and design thinking into a functional system', 'Speed typing', 'Following instructions without thinking'], correctAnswer: 1 },
      { id: 'w8-post-6', text: 'How did your understanding of biosignals change from Week 1 to Week 8?', options: ['It did not change', 'I went from theoretical understanding to practical experience with real signals, noise, and limitations', 'I forgot everything from Week 1', 'I understood everything perfectly from Day 1'], correctAnswer: 1 },
      { id: 'w8-post-7', text: 'What role did peer collaboration play in your project?', options: ['No role at all', 'Peer feedback at multiple stages improved my design, identified blind spots, and challenged assumptions', 'Peers only slowed me down', 'I worked completely alone'], correctAnswer: 1 },
      { id: 'w8-post-8', text: 'What would you tell a student starting this studio next semester?', options: ['Skip the readings', 'Start prototyping early, embrace failure as learning, and document everything', 'Wait until the last week to build', 'Do not attend the in-studio sessions'], correctAnswer: 1 },
      { id: 'w8-post-9', text: 'How does your final design documentation support future development?', options: ['It does not support anything', 'It provides a roadmap of decisions, test results, and known issues for anyone continuing the work', 'Documentation is just for grading', 'I did not write documentation'], correctAnswer: 1 },
      { id: 'w8-post-10', text: 'What is the most important quality of a good engineering prototype?', options: ['It must be beautiful', 'It must effectively test a hypothesis and generate actionable learning', 'It must have every possible feature', 'It must be cheap'], correctAnswer: 1 },
    ],
  },
};
