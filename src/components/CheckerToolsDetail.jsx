import React from 'react';
import { 
  Cpu, 
  Search, 
  Eye, 
  Layers, 
  ShieldCheck, 
  CheckCircle2, 
  FileCheck2, 
  Sparkles, 
  UploadCloud, 
  Activity, 
  AlertTriangle,
  Info,
  ArrowRight,
  Database,
  Terminal,
  ExternalLink
} from 'lucide-react';

export const CheckerToolsDetail = ({ mode = 'text' }) => {
  const modeData = {
    text: {
      headline: 'How We Check Text for Authenticity & AI Probability',
      badge: 'PROBABILITY-BASED NLP ARCHITECTURE',
      calculatesTitle: 'How Let\'s Check Calculates a Text Validity & Authenticity Score',
      calculatesDesc: 'Our text verification engine operates on one fundamental rule: report evidence and probability, not subjective certainty. Rather than stamping content with a simplistic true/false label, we evaluate testable factual claims against accredited registries while computing linguistic predictability signals.',
      accuracyNote: 'Accuracy note: We are often asked whether our AI detector is 100% accurate, and the honest answer is always no — that is the sort of claim you should question wherever you meet it. Every detector produces the occasional false positive, especially on overly formal or heavily edited writing. That is why we show the probability score alongside sentence-level signals and primary citations for you to review.',
      metrics: [
        { label: 'PER CHECK', val: 'Up to 10,000 words' },
        { label: 'RESULT', val: 'Probability score + sentence signals' },
        { label: 'VERDICT STYLE', val: 'Probability + primary citations' },
        { label: 'PRICE', val: '₹0 (100% Free)' },
        { label: 'LANGUAGES', val: 'English, हिन्दी, ਪੰਜਾਬੀ' },
        { label: 'CITATIONS', val: 'Traceable primary URLs' }
      ],
      steps: [
        { step: 1, title: 'Enter or Paste Text', desc: 'Paste the suspicious WhatsApp forward, viral headline, essay, or political statement into the input box (up to 10,000 words).' },
        { step: 2, title: 'Hit "Check for Truth & AI"', desc: 'Our backend decomposes sentences, decouples verifiable claims, and queries authoritative registries in parallel.' },
        { step: 3, title: 'Review Probability & Citations', desc: 'Read the independent dual verdict: Factual Evidence status backed by traceable citations, and statistical AI probability.' },
        { step: 4, title: 'Inspect Sentence-Level Highlights', desc: 'Review individual highlighted sentences to see which specific phrases exhibited synthetic wording or missing context.' }
      ],
      tools: [
        { name: 'Google Fact Check Tools API', purpose: 'Accredited Fact Check Database', desc: 'Matches extracted factual claims against thousands of verified debunkings published by IFCN-signatory fact-checkers.', tag: 'Evidence Registry' },
        { name: 'ClaimBuster Semantic Decoupler', purpose: 'Factual vs. Opinion Claim Separation', desc: 'Uses supervised NLP models to isolate testable factual assertions from personal commentary, hyperbole, and satire.', tag: 'Semantic NLP' },
        { name: 'Perplexity & Burstiness Stylometry', purpose: 'Token Predictability Distribution', desc: 'Measures language model perplexity and variation in sentence lengths (burstiness), which sharply differentiate LLM outputs from natural human writing.', tag: 'Statistical Math' },
        { name: 'Government Circular & Gazette Index', purpose: 'Official Policy & Scheme Verification', desc: 'Cross-checks welfare scheme names, subsidy amounts, and hiring notifications against published government gazettes.', tag: 'Primary Records' },
        { name: 'RoBERTa AI Language Classifier', purpose: 'Deep Neural Pattern Detection', desc: 'Identifies characteristic synthetic token transitions, repetitive grammatical symmetry, and lack of idiosyncratic style.', tag: 'Transformer Model' },
        { name: 'N-Gram Repetition & Redundancy Scanner', purpose: 'Repetition Anomaly Engine', desc: 'Surfaces excessive synonym looping and rigid syntactic scaffolding typical of automated text generators.', tag: 'Stylometry' }
      ],
      useCases: [
        { title: 'Viral WhatsApp & Telegram Forwards', desc: 'Investigate viral health tips, free laptop/monetary schemes, and sensational rumors circulated in family groups.' },
        { title: 'News Headlines & Social Posts', desc: 'Verify breaking political claims, crisis updates, and viral tweets against documented wire reports.' },
        { title: 'Student Essays & Academic Submissions', desc: 'Check student assignments for AI generation while preventing false accusations on diligent writers.' },
        { title: 'Articles, Blogs & Content Writing', desc: 'Ensure web articles and editorial content are authentically human-written before publication.' },
        { title: 'Government Subsidy & Job Notices', desc: 'Expose fraudulent recruitment circulars demanding advance application fees under fake ministry names.' },
        { title: 'Public Speeches & Press Releases', desc: 'Audit quotes attributed to public officials to confirm date, occasion, and original verbatim context.' }
      ],
      detectedGenerators: [
        { name: 'ChatGPT (GPT-4o / GPT-4)', provider: 'OpenAI' },
        { name: 'Claude 3.5 Sonnet', provider: 'Anthropic' },
        { name: 'Gemini 1.5 Pro / Flash', provider: 'Google' },
        { name: 'DeepSeek V3 / R1', provider: 'DeepSeek' },
        { name: 'Grok 2', provider: 'xAI' },
        { name: 'Llama 3.3', provider: 'Meta' }
      ]
    },

    image: {
      headline: 'How We Inspect Images for AI Generation & Tampering',
      badge: 'IMAGE FORENSICS & C2PA ARCHITECTURE',
      calculatesTitle: 'How Let\'s Check Analyzes Image Authenticity & Metadata',
      calculatesDesc: 'Our image detector performs layered forensic inspection: parsing cryptographic C2PA Content Credentials, auditing IPTC/EXIF camera tags, and scanning pixel frequency distributions for generative diffusion artifacts.',
      accuracyNote: 'Forensic note: Generative AI tools (Midjourney, DALL-E, Flux) synthesize textures with distinct mathematical patterns in the frequency domain. Even when EXIF metadata is stripped by social networks, our structural frequency analysis flags synthetic hallmarks.',
      metrics: [
        { label: 'FORMATS', val: 'JPG, PNG, WebP, HEIC' },
        { label: 'ANALYSIS', val: 'EXIF + C2PA + Diffusion Artifacts' },
        { label: 'DETECTION', val: 'DALL-E, Midjourney, Stable Diffusion' },
        { label: 'PRICE', val: '₹0 (100% Free)' },
        { label: 'REVERSE SEARCH', val: 'Live provenance matching' },
        { label: 'REPORT', val: 'Exportable forensic report' }
      ],
      steps: [
        { step: 1, title: 'Upload Image or Drop File', desc: 'Select or drag your image file (JPG, PNG, WebP). Files are processed securely in temporary sandbox memory.' },
        { step: 2, title: 'Run Multi-Engine Forensics', desc: 'The analyzer extracts EXIF camera hardware tags, checks for C2PA cryptographic signatures, and computes frequency transforms.' },
        { step: 3, title: 'Inspect Tamper & Synthetic Markers', desc: 'Review the detection gauge, synthetic probability, camera make/model, original timestamps, and software editing history.' }
      ],
      tools: [
        { name: 'EXIF & IPTC Deep Parser (exifr)', purpose: 'Camera Hardware & Capture Metadata', desc: 'Extracts shutter speed, camera model, lens serial, capture timestamp, and software signature tags (e.g., Photoshop, Midjourney).', tag: 'Metadata Forensics' },
        { name: 'C2PA Content Credentials Verifier', purpose: 'Cryptographic Provenance Manifests', desc: 'Validates Coalition for Content Provenance and Authenticity (C2PA) digital signatures embedded by cameras and AI generators.', tag: 'Cryptographic Trust' },
        { name: 'Discrete Cosine Transform (DCT) Analyzer', purpose: 'Frequency Domain Diffusion Artifacts', desc: 'Exposes high-frequency grid irregularities and unnatural symmetry characteristic of latent diffusion models.', tag: 'Signal Processing' },
        { name: 'Error Level Analysis (ELA)', purpose: 'Compression Tampering Detection', desc: 'Highlights differential JPEG compression levels to identify localized image splicing, object insertion, and cloning.', tag: 'Pixel Forensics' },
        { name: 'Facial Landmark & Iris Consistency', purpose: 'Deepfake & AI Portrait Detection', desc: 'Inspects ear symmetry, pupil reflections, tooth alignment, and hair boundary blending where generative models fail.', tag: 'Biometric Analysis' },
        { name: 'Open Reverse Image Registry Matcher', purpose: 'Historic Source Traceability', desc: 'Queries indexed news archives to find where the photograph was first published and under what original context.', tag: 'Provenance Trace' }
      ],
      useCases: [
        { title: 'Inspect Product & Marketplace Images', desc: 'Verify product photos and promotional visuals across online marketplaces to avoid counterfeit goods.' },
        { title: 'Verify Documents & Identity Images', desc: 'Analyze identity cards, passports, and scanned documents for signs of AI generation or visual manipulation.' },
        { title: 'Detect Fake Receipts & Proof of Payment', desc: 'Review receipts, invoices, and payment screenshots for synthetic edits before approving refunds or payouts.' },
        { title: 'Analyze News & Media Images', desc: 'Review images used in breaking news articles and viral blogs to confirm if scenes are authentic or staged.' },
        { title: 'Verify Profile & Avatar Images', desc: 'Detect AI-generated synthetic faces (GANs) used in fake accounts, romantic scams, and sockpuppet networks.' },
        { title: 'Analyze AI-Generated Artwork', desc: 'Identify illustrations, digital designs, and creative artwork produced by generative image synthesis models.' }
      ],
      detectedGenerators: [
        { name: 'DALL-E 3', provider: 'OpenAI' },
        { name: 'Midjourney v6', provider: 'Midjourney' },
        { name: 'Stable Diffusion XL / 3.5', provider: 'Stability AI' },
        { name: 'Flux.1', provider: 'Black Forest Labs' },
        { name: 'Imagen 3', provider: 'Google DeepMind' },
        { name: 'GANs & StyleGAN', provider: 'Generative Adversarial' }
      ]
    },

    url: {
      headline: 'How We Audit Web Links & Online Articles',
      badge: 'SSRF-SHIELDED WEB CRAWLER & CITATION SCANNER',
      calculatesTitle: 'How Let\'s Check Validates News URLs & Article Credibility',
      calculatesDesc: 'When you submit a link, Let\'s Check retrieves article content through an isolated sandbox preventing Server-Side Request Forgery. It then extracts metadata, publication dates, and author bylines while cross-referencing domain trust ratings.',
      accuracyNote: 'Safe browsing note: Our crawler enforces private IP blacklisting (preventing access to internal network infrastructure) and inspects domain registration age to uncover fly-by-night disinformation domains.',
      metrics: [
        { label: 'CRAWLER', val: 'SSRF-isolated sandbox' },
        { label: 'METADATA', val: 'OpenGraph, Schema.org, JSON-LD' },
        { label: 'DOMAIN AUDIT', val: 'ICANN WHOIS & Registry Age' },
        { label: 'PRICE', val: '₹0 (100% Free)' },
        { label: 'SAFETY', val: 'No malware / tracker exposure' },
        { label: 'FACT-CHECKS', val: 'Live registry cross-match' }
      ],
      steps: [
        { step: 1, title: 'Paste Article or Web URL', desc: 'Paste the web link of the news story, blog post, or social media announcement.' },
        { step: 2, title: 'Safe Sandboxed Extraction', desc: 'Our crawler safely fetches text, author bylines, and timestamps without executing client-side tracking scripts.' },
        { step: 3, title: 'Cross-Match Factual Claims', desc: 'Claims in the article are automatically extracted and matched against official registers and accredited debunkings.' }
      ],
      tools: [
        { name: 'SSRF-Shielded Article Fetcher', purpose: 'Safe Network Isolation', desc: 'Safely retrieves web contents with strict private network protection (blocking 10.0.0.0/8, 127.0.0.1, 169.254.0.0/16).', tag: 'Network Security' },
        { name: 'OpenGraph & JSON-LD Parser', purpose: 'Structured Metadata Verification', desc: 'Extracts published date, author credentials, publisher organization schema, and editorial corrections history.', tag: 'Schema Forensics' },
        { name: 'Domain Age & WHOIS Auditor', purpose: 'Spoofed & Typosquatted Domain Detection', desc: 'Checks domain creation date via ICANN WHOIS records to identify newly registered fake news websites masquerading as legitimate portals.', tag: 'Domain Intelligence' },
        { name: 'Wayback Machine Archive Resolver', purpose: 'Historical Content Delta Inspection', desc: 'Compares live article text against indexed snapshots to catch stealth retro-edits and silent retractions.', tag: 'Archive Verification' },
        { name: 'Accredited Fact Check Cross-Matcher', purpose: 'Known Hoax URL Matching', desc: 'Cross-references the domain and article title against indexed registries of verified fact-checking organizations.', tag: 'Registry Match' },
        { name: 'Content Credibility Scorer', purpose: 'Source Reliability Profiling', desc: 'Evaluates the publishing entity against recognized journalistic codes of ethics and transparency registries.', tag: 'Reputation Profiling' }
      ],
      useCases: [
        { title: 'Fake Government Scheme Portals', desc: 'Identify cloned websites masquerading as government application portals collecting bank details.' },
        { title: 'Clickbait & Disinformation Farms', desc: 'Detect sensational articles published by untraceable ad-arbitrage domains.' },
        { title: 'Social Media Viral Links', desc: 'Check links shared on X (Twitter), Facebook, Reddit, or WhatsApp before retweeting.' },
        { title: 'Corporate Press Releases', desc: 'Verify whether a corporate announcement or financial acquisition notice is genuinely published by the company.' }
      ],
      detectedGenerators: [
        { name: 'Cloned Phishing Templates', provider: 'Credential Harvesters' },
        { name: 'AI Disinformation Farms', provider: 'Automated News Sites' },
        { name: 'Typosquatted News Portals', provider: 'Brand Impersonators' },
        { name: 'Fabricated Press Wires', provider: 'Spoofed Releases' }
      ]
    },

    audio: {
      headline: 'How We Inspect Audio Notes & Voice Clips',
      badge: 'ACOUSTIC FORENSICS & SPECTRAL PHONETICS',
      calculatesTitle: 'How Let\'s Check Evaluates Synthetic Voice & Speech Claims',
      calculatesDesc: 'Our audio verification pipeline combines dual analysis: acoustic phonetic inspection (detecting synthetic vocal tract anomalies, unnatural pitch stability, and missing breath intervals) and automated speech claim transcription for fact-checking.',
      accuracyNote: 'Acoustic note: Modern voice cloning tools (ElevenLabs, XTTS) create convincing timbres but often leave distinct signatures in spectral formant transitions and lack organic micro-tremors present in human vocal cords.',
      metrics: [
        { label: 'FORMATS', val: 'MP3, WAV, M4A, OGG, AAC' },
        { label: 'AUDIO FORENSICS', val: 'Spectral Formants + Jitter/Shimmer' },
        { label: 'TRANSCRIPTION', val: 'High-accuracy speech-to-claim NLP' },
        { label: 'PRICE', val: '₹0 (100% Free)' },
        { label: 'DETECTION', val: 'ElevenLabs, Play.ht, Resemble AI' },
        { label: 'PROOF', val: 'Acoustic waveform metrics' }
      ],
      steps: [
        { step: 1, title: 'Upload Voice Note or Audio File', desc: 'Upload WhatsApp voice notes or audio files up to 25MB for immediate processing.' },
        { step: 2, title: 'Acoustic & Speech Extraction', desc: 'The engine generates spectral spectrograms, calculates pitch variance, and transcribes spoken claims.' },
        { step: 3, title: 'Review Voice Authenticity & Facts', desc: 'Inspect acoustic authenticity signals alongside primary fact-check evidence for any statements made.' }
      ],
      tools: [
        { name: 'FFmpeg Audio Decomposition', purpose: 'Lossless Audio Stream Normalization', desc: 'Converts compressed voice notes into high-resolution PCM waveforms for precise temporal analysis.', tag: 'Audio Processing' },
        { name: 'Spectrogram & Formant Frequency Mapper', purpose: 'Synthetic Vocal Tract Forensics', desc: 'Maps resonant formant frequencies (F1, F2, F3) to detect unnatural robotic smoothing and phase discontinuities.', tag: 'Phonetics' },
        { name: 'Pitch Jitter & Shimmer Engine', purpose: 'Micro-Perturbation Analysis', desc: 'Evaluates micro-variations in vocal frequency (jitter) and amplitude (shimmer); synthetic voices display unnatural mechanical uniformity.', tag: 'Acoustic Forensics' },
        { name: 'Breath & Inhalation Pattern Detector', purpose: 'Organic Breathing Biomarkers', desc: 'Audits natural inhalation pauses and vocal cord relaxation events typical of authentic human speech.', tag: 'Biometrics' },
        { name: 'Speech-to-Claim NLP Transcriber', purpose: 'Spoken Fact Extraction', desc: 'Converts spoken dialogue into structured claims and searches accredited fact-check databases for historical debunkings.', tag: 'Speech NLP' },
        { name: 'Neural Voice Clone Signature Classifier', purpose: 'Known Voice Engine Profiling', desc: 'Compares audio spectral fingerprints against known generative voice models (ElevenLabs, OpenAI Voice, VALL-E).', tag: 'Deep Learning' }
      ],
      useCases: [
        { title: 'WhatsApp Audio Forwards', desc: 'Verify viral voice notes claiming impending emergencies, banking disruptions, or military action.' },
        { title: 'Political & Celebrity Voice Clones', desc: 'Detect synthetic voice clips impersonating political leaders or celebrities during elections.' },
        { title: 'CEO & Emergency Fraud Calls', desc: 'Investigate emergency voice notes requesting urgent fund transfers or sensitive credentials.' },
        { title: 'Podcast & Interview Audio Clips', desc: 'Confirm whether controversial statements were genuinely uttered or fabricated using voice synthesis.' }
      ],
      detectedGenerators: [
        { name: 'ElevenLabs Prime Voice', provider: 'ElevenLabs' },
        { name: 'OpenAI Voice Engine', provider: 'OpenAI' },
        { name: 'XTTS v2', provider: 'Coqui / Open Source' },
        { name: 'Resemble AI', provider: 'Resemble' },
        { name: 'Play.ht', provider: 'PlayHT' },
        { name: 'Bark & AudioCraft', provider: 'Meta' }
      ]
    },

    video: {
      headline: 'How We Inspect Video Keyframes & Deepfake Footage',
      badge: 'TEMPORAL VIDEO FORENSICS & KEYFRAME EXTRACTION',
      calculatesTitle: 'How Let\'s Check Analyzes Video Authenticity',
      calculatesDesc: 'Video manipulation is investigated across multiple dimensions: extracting discrete keyframes (I-frames) using FFmpeg, auditing temporal face consistency, inspecting lip-sync audio alignment, and verifying historical video reuse.',
      accuracyNote: 'Forensic note: Video deepfakes often look convincing when played at regular speed, but inspecting individual boundary frames reveals tell-tale warping, blending lines around collars, and unnatural eye-blink distributions.',
      metrics: [
        { label: 'FORMATS', val: 'MP4, WebM, MOV (up to 50MB)' },
        { label: 'EXTRACTION', val: 'FFmpeg temporal keyframe slicing' },
        { label: 'FORENSICS', val: 'Face boundary + Lip-Sync + Compression' },
        { label: 'ACCESS', val: 'Free account required for heavy forensics' },
        { label: 'DETECTION', val: 'Sora, Runway, Kling, FaceSwap' },
        { label: 'REPORT', val: 'Frame-by-frame audit breakdown' }
      ],
      steps: [
        { step: 1, title: 'Upload Video File', desc: 'Upload the suspicious video clip (MP4, WebM up to 50MB) with a free account.' },
        { step: 2, title: 'Temporal Keyframe Slicing', desc: 'FFmpeg extracts intra-coded keyframes across time intervals to inspect boundary consistency.' },
        { step: 3, title: 'Inspect Facial & Audio Alignment', desc: 'Examine facial warping flags, eye-blink periodicity, audio lip-sync coherence, and reverse video matches.' }
      ],
      tools: [
        { name: 'FFmpeg Temporal Keyframe Engine', purpose: 'I/P/B Frame Decomposition', desc: 'Extracts discrete intra-frames without compression distortion to analyze temporal continuity between cuts.', tag: 'Video Core' },
        { name: 'Facial Boundary & Blending Inspector', purpose: 'Deepfake Face-Swap Detection', desc: 'Detects blending seams, skin tone inconsistencies, and collar clipping where artificial faces are composited onto bodies.', tag: 'Visual Forensics' },
        { name: 'Audio-Visual Lip Sync Coherence Analyzer', purpose: 'Phoneme-Viseme Alignment', desc: 'Calculates cross-correlation between spoken phonetic sounds and mouth viseme movements to detect dubbed or cloned audio.', tag: 'Multi-Modal' },
        { name: 'Temporal Eye-Blink Frequency Monitor', purpose: 'Biological Involuntary Biomarkers', desc: 'Measures natural human blink rates and duration; early and mid-tier deepfakes frequently produce anomalous blink dynamics.', tag: 'Biometrics' },
        { name: 'Reverse Video Frame Search', purpose: 'Recycled Crisis Footage Detection', desc: 'Queries indexed video archives to detect old video clips falsely passed off as new breaking events.', tag: 'Provenance Trace' },
        { name: 'Compression Block Discontinuity Analyzer', purpose: 'Spatial Splice Detection', desc: 'Maps macroblock quantization errors to identify regions of the video that underwent re-encoding.', tag: 'Codec Forensics' }
      ],
      useCases: [
        { title: 'Political Deepfake Speeches', desc: 'Detect synthetic videos of public officials announcing false policies or emergency orders.' },
        { title: 'Recycled Crisis & War Footage', desc: 'Expose video clips from video games or old conflicts passed off as ongoing geopolitical events.' },
        { title: 'Celebrity Crypto & Investment Scams', desc: 'Verify viral video reels of well-known entrepreneurs endorsing unauthorized investment schemes.' },
        { title: 'Manipulated Broadcast News Clips', desc: 'Confirm whether television news clips have had their chyrons (tickers) altered or audio replaced.' }
      ],
      detectedGenerators: [
        { name: 'OpenAI Sora', provider: 'OpenAI' },
        { name: 'Runway Gen-3 Alpha', provider: 'Runway' },
        { name: 'Kling AI', provider: 'Kuaishou' },
        { name: 'Luma Dream Machine', provider: 'Luma AI' },
        { name: 'Pika 2.0', provider: 'Pika' },
        { name: 'FaceSwap & DeepFaceLab', provider: 'Open Source GANs' }
      ]
    },

    pdf: {
      headline: 'How We Inspect Official PDF Documents & Notices',
      badge: 'DOCUMENT STREAM & REVISION FORENSICS',
      calculatesTitle: 'How Let\'s Check Analyzes PDF Circulars & Authenticity',
      calculatesDesc: 'Fraudulent notices frequently circulate as scanned PDFs with fabricated ministry letterheads. Let\'s Check parses raw document streams, software creator signatures, embedded font metrics, and digital PKI certificate chains.',
      accuracyNote: 'Document security note: Legitimate government circulars follow standardized publication workflows. Scanned notices containing mismatched digital creation dates, missing font streams, or Photoshop editing signatures are immediately flagged.',
      metrics: [
        { label: 'FORMATS', val: 'PDF Documents (up to 20MB)' },
        { label: 'STREAM PARSING', val: 'PDF.js text & vector extraction' },
        { label: 'METADATA', val: 'XMP Creator + Modification Timestamps' },
        { label: 'PRICE', val: '₹0 (100% Free)' },
        { label: 'SIGNATURES', val: 'PKI Certificate validation' },
        { label: 'CROSS-CHECK', val: 'Official gazette database matching' }
      ],
      steps: [
        { step: 1, title: 'Upload PDF Document', desc: 'Upload the circular, public notification, or statement (up to 20MB).' },
        { step: 2, title: 'Stream & Metadata Parsing', desc: 'The parser extracts raw text streams, audits creator software tags, and validates digital signatures.' },
        { step: 3, title: 'Review Authenticity Audit', desc: 'Read document provenance findings alongside cross-checked government notifications.' }
      ],
      tools: [
        { name: 'PDF.js Raw Stream Extractor', purpose: 'Direct Text Stream Inspection', desc: 'Extracts direct postscript text streams to distinguish native digital documents from scanned graphic overlays.', tag: 'Document Parser' },
        { name: 'XMP Producer & Software Tag Auditor', purpose: 'Editing Software Provenance', desc: 'Extracts creator tool signatures (e.g., LibreOffice, Adobe InDesign vs. Photoshop/Canva) and modification history.', tag: 'Metadata' },
        { name: 'PKI Digital Signature Validator', purpose: 'Cryptographic Certificate Verification', desc: 'Validates X.509 cryptographic signatures embedded in official notices against trusted Root Certificate Authorities.', tag: 'Cryptographic PKI' },
        { name: 'Font Embedding & Kerning Validator', purpose: 'Typography Tampering Detection', desc: 'Detects mismatched embedded fonts and kerning inconsistencies where numbers or names have been altered.', tag: 'Typography Forensics' },
        { name: 'Official Gazette & Circular Index', purpose: 'Primary Record Cross-Matching', desc: 'Compares notification numbers, dates, and signee designations against indexed public gazette archives.', tag: 'Registry Match' },
        { name: 'Document Hash & Duplicate Detector', purpose: 'Known Scam Circular Recognition', desc: 'Matches SHA-256 document checksums against databases of known fraudulent notices and scam circulars.', tag: 'Integrity Check' }
      ],
      useCases: [
        { title: 'Official Ministry Circulars & Schemes', desc: 'Verify public notices announcing recruitment exams, exam postponements, and welfare allowances.' },
        { title: 'Academic Degree & Experience Certificates', desc: 'Audit university transcripts, scorecards, and employment experience letters for digital tampering.' },
        { title: 'Bank Statements & Financial Letters', desc: 'Inspect bank statements, loan sanction letters, and audit certifications for altered figures.' },
        { title: 'Court Orders & Legal Affidavits', desc: 'Confirm public case numbers, judicial signatures, and authentic filing timestamps.' }
      ],
      detectedGenerators: [
        { name: 'Photoshop Spliced Notices', provider: 'Graphic Manipulators' },
        { name: 'Canva Modified Circulars', provider: 'Template Re-use' },
        { name: 'AI-Generated Letterheads', provider: 'Synthetic Documents' },
        { name: 'Forged Stamp Overlays', provider: 'Digital Pastes' }
      ]
    }
  };

  const data = modeData[mode] || modeData.text;

  return (
    <div className="w-full space-y-16 pt-8">
      
      {/* 1. HOW IT CALCULATES AN EVALUATION (Inspired by Reference Image 2) */}
      <section className="macos-card rounded-3xl p-8 sm:p-12 border border-[#E5E5EA] dark:border-[#2C2F36] shadow-macos-sm">
        <div className="space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-[#007AFF] text-xs font-bold font-typewriter uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>{data.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight">
            {data.calculatesTitle}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Explanation Column */}
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#A5A5AD] leading-relaxed">
                {data.calculatesDesc}
              </p>

              <div className="p-4 sm:p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm leading-relaxed">
                {data.accuracyNote}
              </div>
            </div>

            {/* Right Metrics Specs Grid (Direct Reference to Image 2) */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3 text-xs">
              {data.metrics.map((m, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
                  <span className="text-[#8E8E93] block mb-1 font-bold font-typewriter uppercase tracking-wider">{m.label}</span>
                  <span className="font-bold text-sm text-[#1D1D1F] dark:text-[#F5F5F7] font-typewriter">{m.val}</span>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>


      {/* 2. HOW TO CHECK STEP-BY-STEP (Inspired by Reference Image 3 & 5) */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-[#007AFF] text-xs font-bold uppercase tracking-wider font-typewriter">
            <Layers className="w-3.5 h-3.5" />
            <span>STEP BY STEP GUIDE</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] dark:text-[#F5F5F7]">
            How to Check {mode.toUpperCase()} with Let's Check
          </h3>
        </div>

        <div className="macos-card rounded-3xl p-6 sm:p-10 divide-y divide-[#E5E5EA] dark:divide-[#2C2F36]">
          {data.steps.map((st, sIdx) => (
            <div key={sIdx} className="py-5 first:pt-0 last:pb-0 flex items-start gap-4 sm:gap-6">
              <div className="w-10 h-10 rounded-2xl bg-[#007AFF]/10 text-[#007AFF] font-black text-sm flex items-center justify-center shrink-0 font-typewriter">
                {st.step}
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#007AFF] font-typewriter">Step {st.step}</span>
                <h4 className="text-base font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">{st.title}</h4>
                <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A5A5AD] leading-relaxed">{st.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* 3. WHAT TOOLS & ENGINES WE USE (User Specific Request) */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-bold uppercase tracking-wider font-typewriter">
            <Cpu className="w-3.5 h-3.5" />
            <span>Verification Tooling & Engines</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] dark:text-[#F5F5F7]">
            Tools &amp; Forensic Engines Used For This Verification
          </h3>
          <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A5A5AD] max-w-2xl mx-auto">
            We use verifiable, industry-standard forensic libraries and verified public registries to avoid black-box assumptions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.tools.map((tool, tIdx) => (
            <div 
              key={tIdx}
              className="macos-card rounded-3xl p-6 flex flex-col justify-between hover:translate-y-[-2px] transition-all border border-[#E5E5EA] dark:border-[#2C2F36]"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold font-typewriter uppercase tracking-wider px-2 py-0.5 rounded bg-black/5 dark:bg-white/10 text-[#6E6E73] dark:text-[#A5A5AD]">
                    {tool.tag}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-[#007AFF]/10 text-[#007AFF] flex items-center justify-center">
                    <Terminal className="w-4 h-4" />
                  </div>
                </div>
                <h4 className="text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7] mb-1">
                  {tool.name}
                </h4>
                <p className="text-xs font-semibold text-[#007AFF] mb-2 font-typewriter">
                  {tool.purpose}
                </p>
                <p className="text-xs text-[#6E6E73] dark:text-[#A5A5AD] leading-relaxed">
                  {tool.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* 4. WHAT YOU CAN CHECK (Direct Reference to Image 4) */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] dark:text-[#F5F5F7]">
            What You Can Check with Let's Check {mode.charAt(0).toUpperCase() + mode.slice(1)} Checker
          </h3>
          <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A5A5AD] max-w-2xl mx-auto">
            Common real-world formats and suspicious content patterns evaluated daily.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.useCases.map((uc, uIdx) => (
            <div 
              key={uIdx}
              className="macos-card rounded-3xl p-6 border border-[#E5E5EA] dark:border-[#2C2F36] space-y-2.5"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <h4 className="text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">{uc.title}</h4>
              </div>
              <p className="text-xs text-[#6E6E73] dark:text-[#A5A5AD] leading-relaxed">{uc.desc}</p>
            </div>
          ))}
        </div>
      </section>


      {/* 5. DETECT TODAY'S POPULAR GENERATORS (Direct Reference to Image 5) */}
      <section className="macos-card rounded-3xl p-8 sm:p-10 border border-[#E5E5EA] dark:border-[#2C2F36] text-center space-y-6">
        <div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#1D1D1F] dark:text-[#F5F5F7]">
            Detect Content From Today's Most Popular AI Generators &amp; Models
          </h3>
          <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A5A5AD] mt-1">
            Let's Check analyzes patterns regardless of model release or version update.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 w-full">
          {data.detectedGenerators.map((gen, gIdx) => (
            <div 
              key={gIdx}
              className="px-4 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 flex items-center gap-2.5 hover:border-[#007AFF]/40 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-[#007AFF]"></span>
              <span className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7] font-typewriter">{gen.name}</span>
              <span className="text-[10px] text-[#8E8E93]">({gen.provider})</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

