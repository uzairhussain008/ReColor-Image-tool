export interface PageFaq {
  question: string;
  answer: string;
}

export interface PageTip {
  title: string;
  description: string;
}

export interface PageStep {
  title: string;
  description: string;
}

export interface PageSectionBlock {
  heading: string;
  paragraphs: string[];
}

export interface ToolOrTrustPage {
  slug: string;
  path: string;
  kind: 'tool' | 'trust';
  navLabel: string;
  anchorLabel?: string;
  title: string; // < 60 chars
  description: string; // 150-160 chars with CTA
  canonical: string;
  h1: string;
  breadcrumbName: string;
  intro: string[];
  // For tool pages
  steps?: PageStep[];
  tips?: PageTip[];
  faqs?: PageFaq[];
  relatedPaths?: string[];
  ctaLabel?: string;
  // For trust pages
  sections?: PageSectionBlock[];
  contactEmail?: string;
  lastUpdated?: string;
}

export const SITE_ORIGIN = 'https://recolorimage.ai.studio';

export const TOOL_PAGES: ToolOrTrustPage[] = [
  {
    slug: 'duotone-photo-effect',
    path: '/duotone-photo-effect',
    kind: 'tool',
    navLabel: 'Duotone Photo Effect',
    anchorLabel: 'Duotone Photo Effect Maker',
    title: 'Duotone Photo Effect Online – Free Duotone Image Maker',
    description:
      'Create a bold duotone photo effect online by mapping shadows and highlights to two custom colors. Free, private, no sign-up required. Try the duotone maker now.',
    canonical: `${SITE_ORIGIN}/duotone-photo-effect`,
    h1: 'Duotone Photo Effect Online – Free Duotone Image Maker',
    breadcrumbName: 'Duotone Photo Effect',
    ctaLabel: 'Open Duotone Maker in Editor',
    intro: [
      'A duotone effect transforms a full-color photograph into a clean, graphic two-tone composition by mapping darker shadow pixels to one color and brighter highlight pixels to another. Graphic designers use this style for concert posters, editorial headers, Spotify-inspired album artwork, and bold social media cards.',
      'ReColor Image includes a dedicated duotone image generator right inside your browser. You can start with curated palettes like Teal & Orange, Cyberpunk, Amber & Navy, or Monochrome Luxe, or pick your own custom shadow and highlight hex colors with a live blend strength slider. Because all pixel math runs locally via HTML5 Canvas, your photos stay private on your device and download cleanly without watermarks.',
    ],
    steps: [
      {
        title: '1. Load Your Photo into the Workspace',
        description:
          'Open the main editor on the homepage, drag and drop a JPG, PNG, or WEBP photo up to 25MB, or click any sample image to test the effect right away.',
      },
      {
        title: '2. Open the Recolor & Duotone Tab',
        description:
          'Switch to the Recolor & Duotone tab in the right control panel and scroll to Duotone Palette Mapping. Click one of the built-in presets or select Apply Duotone.',
      },
      {
        title: '3. Customize Shadow, Highlight, and Blend Strength',
        description:
          'Use the Shadow Tone and Highlight Tone color pickers to set your exact brand or poster hex codes, then slide Duotone Blend Strength between 0% and 100% to dial in the intensity.',
      },
      {
        title: '4. Compare and Export in Full Resolution',
        description:
          'Drag the Split Slider or Side by Side toggle to compare against the original image, then export your duotone artwork as a lossless PNG, JPG, or WEBP file.',
      },
    ],
    tips: [
      {
        title: 'Start with High-Contrast Photos',
        description:
          'Portraits with clear rim lighting, dark jackets against bright skies, or crisp architectural shadows create the sharpest separation between your two mapped colors.',
      },
      {
        title: 'Keep Shadows Darker Than Highlights',
        description:
          'Choosing a deep navy, charcoal, or forest green for the Shadow Tone and a bright coral, gold, or cyan for the Highlight Tone preserves natural depth instead of flattening faces.',
      },
      {
        title: 'Boost Contrast Before Exporting',
        description:
          'If your duotone album cover effect looks slightly muddy, switch briefly to the Adjust tab and nudge Contrast up by +10 to +25 so midtones pop cleanly.',
      },
      {
        title: 'Blend Subtle Duotones for Web Banners',
        description:
          'Lowering Duotone Blend Strength to around 55–75% lets subtle natural skin tones or texture show through while keeping a unified editorial color grade.',
      },
    ],
    faqs: [
      {
        question: 'How does the duotone effect online work?',
        answer:
          'The tool converts each pixel’s brightness into a luminance value and linearly interpolates between your chosen Shadow Tone and Highlight Tone inside your browser using HTML5 Canvas.',
      },
      {
        question: 'Can I make a duotone album cover effect with custom brand colors?',
        answer:
          'Yes. You can pick any color for shadows and highlights using the native color pickers alongside the 6 built-in duotone palettes, and adjust blend strength in real time.',
      },
      {
        question: 'Does the duotone image generator upload my photo or add watermarks?',
        answer:
          'No. Everything runs locally on your device with zero uploads, no account required, and clean high-resolution exports.',
      },
      {
        question: 'What formats can I download after applying a duotone effect?',
        answer:
          'You can save your finished artwork at its original pixel dimensions in PNG, JPG, or WEBP format.',
      },
    ],
    relatedPaths: ['/photo-color-tint', '/private-image-color-changer', '/product-color-preview'],
  },
  {
    slug: 'private-image-color-changer',
    path: '/private-image-color-changer',
    kind: 'tool',
    navLabel: 'Private Color Changer',
    anchorLabel: 'Private Image Color Changer',
    title: 'Private Image Color Changer – Recolor Photos Locally',
    description:
      'Use a 100% private image color changer in your browser. Recolor photos locally via HTML5 Canvas without uploading files or signing up. Start editing free now.',
    canonical: `${SITE_ORIGIN}/private-image-color-changer`,
    h1: 'Private Image Color Changer – Recolor Photos Without Uploading',
    breadcrumbName: 'Private Image Color Changer',
    ctaLabel: 'Launch Private Editor Now',
    intro: [
      'Most online photo editors send your files to a remote cloud server before you can even move a slider. When you are working with unreleased client concepts, family portraits, medical or legal visuals, or personal photography, uploading files to unknown servers creates unnecessary privacy risks.',
      'ReColor Image is built as a strictly browser-based image color changer. Every preset, slider adjustment, duotone wash, and manual brush stroke runs directly inside your browser memory through the HTML5 Canvas API. Because there is no server upload queue, you can recolor images without uploading a single byte of your photo, with zero sign-up and zero watermarks. You can recolor (or recolour) a picture or photo privately right on your own device in seconds.',
    ],
    steps: [
      {
        title: '1. Select a Photo Directly From Your Device',
        description:
          'Click Browse Photo from Device or drag a JPG, PNG, or WEBP file into the homepage editor. Your browser reads the file locally via an object URL without sending it across the network.',
      },
      {
        title: '2. Apply Color Edits Locally in Memory',
        description:
          'Test 10 instant presets, adjust Brightness, Contrast, Saturation, Hue, Temperature, and Tint, apply a duotone mapping, or paint selective accents manually with the brush.',
      },
      {
        title: '3. Review Before and After Side by Side',
        description:
          'Use the Split Slider or Side by Side workspace views to inspect fine details at up to 250% zoom while the original image stays untouched.',
      },
      {
        title: '4. Save Straight Back to Your Disk',
        description:
          'Click Download HD or use the Export tab to render a full-resolution PNG, JPG, or WEBP file directly from an offscreen browser canvas to your Downloads folder.',
      },
    ],
    tips: [
      {
        title: 'Ideal for Client & NDA Drafts',
        description:
          'Designers and agencies reviewing confidential packaging or product photography can preview quick color shifts without violating client upload policies.',
      },
      {
        title: 'Works Fast Even on Slow Connections',
        description:
          'Once the webpage loads, editing and full-resolution exporting happen on your device CPU rather than waiting on multi-megabyte upload and download round-trips.',
      },
      {
        title: 'Transparent PNGs Stay Transparent',
        description:
          'Local pixel-buffer processing preserves original alpha channels when you export back to PNG, making it safe for logos, UI assets, and cutout graphics.',
      },
      {
        title: 'Keep Original Files Untouched',
        description:
          'Edits are completely non-destructive until you click download, and the Reset All Edits button restores the unmodified source view immediately.',
      },
    ],
    faqs: [
      {
        question: 'How do I know my photos are really processed without uploading?',
        answer:
          'ReColor Image has no image-upload backend endpoint. It reads local files in your browser using FileReader/Object URLs and manipulates pixel arrays directly via HTML5 Canvas.',
      },
      {
        question: 'Who benefits most from a browser-based private image color changer?',
        answer:
          'Freelancers handling NDA client work, e-commerce teams testing unreleased catalog variants, and anyone editing personal or family photos who prefers keeping files on their own device.',
      },
      {
        question: 'Do I need to create an account or pay to remove watermarks?',
        answer:
          'No. There is no registration wall, no subscription, and zero watermarks on any exported PNG, JPG, or WEBP image.',
      },
      {
        question: 'Does local processing support large high-resolution photos?',
        answer:
          'Yes. You can load images up to 25MB and export them at their full original pixel width and height.',
      },
    ],
    relatedPaths: ['/change-object-color-with-brush', '/product-color-preview', '/photo-color-tint'],
  },
  {
    slug: 'photo-color-tint',
    path: '/photo-color-tint',
    kind: 'tool',
    navLabel: 'Photo Color Tint',
    anchorLabel: 'Add Color Tint to Photo',
    title: 'Add Color Tint to Photo Online Free – Color Overlay Tool',
    description:
      'Add a custom color tint or overlay to any photo online free. Adjust hue, temperature, presets, and blend modes privately in your browser. Try it on a photo now.',
    canonical: `${SITE_ORIGIN}/photo-color-tint`,
    h1: 'Add Color Tint to Photo Online Free',
    breadcrumbName: 'Photo Color Tint',
    ctaLabel: 'Add a Color Tint in Editor',
    intro: [
      'Adding a subtle color tint or chromatic wash is one of the quickest ways to rescue flat daylight lighting, unify mismatched photos in a blog post, or give a modern image a cohesive film mood. Instead of wrestling with multi-layer desktop suites, you can add a color overlay to a photo right in your browser.',
      'ReColor Image combines one-click studio presets, precision Hue, Temperature, and Tint sliders, and a dedicated Color Tint & Wash panel with five blend modes—Color, Overlay, Multiply, Screen, and Soft Light. Every tweak updates immediately in a live split-screen preview with no sign-up and no server uploads. You can recolor (or recolour) a picture or photo in seconds without leaving your browser.',
    ],
    steps: [
      {
        title: '1. Open Your Photo in the Free Editor',
        description:
          'Upload a JPG, PNG, or WEBP file up to 25MB on the homepage, or pick one of the four curated sample images to experiment right away.',
      },
      {
        title: '2. Choose a Base Preset or Color Wash',
        description:
          'Start in the Presets tab with Warm Golden, Cool Marine, Vintage 70s, Cinematic, or Pastel Dream—or jump straight to Recolor & Duotone to apply a custom tint swatch.',
      },
      {
        title: '3. Fine-Tune Blend Mode, Hue, and Temperature',
        description:
          'Adjust Tint Strength from 0% to 100%, switch between Color, Overlay, Multiply, Screen, and Soft Light blend modes, and balance warmth or magenta-green casts in the Adjust tab.',
      },
      {
        title: '4. Compare Before/After and Download',
        description:
          'Slide the comparison divider across your photo to verify highlights and shadows stay natural, then export at full resolution in PNG, JPG, or WEBP.',
      },
    ],
    tips: [
      {
        title: 'Pick the Right Blend Mode for Your Goal',
        description:
          'Use Color blend mode to re-tint hues while keeping original brightness intact, Soft Light for a gentle atmospheric wash, or Overlay for punchy editorial contrast.',
      },
      {
        title: 'Fix Green or Fluorescent Color Casts',
        description:
          'Indoor LED or fluorescent lights often leave a greenish tint on skin or walls. Slide Tint slightly toward magenta and Temperature toward warm amber in the Adjust tab.',
      },
      {
        title: 'Keep Tint Strength Subtle on Portraits',
        description:
          'For natural-looking warmth or cool twilight tones, keeping Tint Strength between 15% and 35% with Soft Light avoids oversaturating skin tones.',
      },
      {
        title: 'Use the Split Slider Before Exporting',
        description:
          'Always drag the Split Slider all the way across faces, white backgrounds, and shadow areas so you do not accidentally clip bright highlights.',
      },
    ],
    faqs: [
      {
        question: 'How can I add a color overlay to a photo without ruining details?',
        answer:
          'Select the Color or Soft Light blend mode inside the Recolor & Duotone tab and keep Tint Strength moderate. Both modes preserve underlying texture and luminance.',
      },
      {
        question: 'Can I combine studio presets with manual hue and temperature sliders?',
        answer:
          'Yes. You can pick any of the 10 presets first and then refine Brightness, Contrast, Saturation, Hue Rotate, Temperature, and Tint in the Adjust tab.',
      },
      {
        question: 'Is this photo color tint online free tool unlimited?',
        answer:
          'Yes. You can tint and download as many photos as you want for free, with no sign-up and no watermark.',
      },
      {
        question: 'Are my tinted photos processed privately?',
        answer:
          'Yes. All color calculations happen locally in your browser using HTML5 Canvas, so your images stay on your device.',
      },
    ],
    relatedPaths: ['/duotone-photo-effect', '/product-color-preview', '/change-object-color-with-brush'],
  },
  {
    slug: 'change-object-color-with-brush',
    path: '/change-object-color-with-brush',
    kind: 'tool',
    navLabel: 'Object Color Brush',
    anchorLabel: 'Change Object Color with Brush',
    title: 'Change Object Color with Brush – Selective Photo Tint',
    description:
      'Recolor part of a photo manually using our selective color brush. Control brush size, opacity, and undo strokes privately in your browser. Try it now.',
    canonical: `${SITE_ORIGIN}/change-object-color-with-brush`,
    h1: 'Change Color of Part of a Photo with a Brush',
    breadcrumbName: 'Selective Color Brush',
    ctaLabel: 'Open Selective Brush in Editor',
    intro: [
      'Sometimes you do not want to shift the entire mood of a photograph—you only want to test a different jacket color, paint a car hood a deeper blue, or add an accent hue to a single prop while keeping the background untouched.',
      'ReColor Image gives you a manual Selective Brush tab built directly into the HTML5 Canvas studio. To be completely transparent: this uses manual brush painting—not AI object detection or automatic background segmentation. You stay in full control of where the color goes using adjustable brush size, opacity, eraser, zoom, and multi-step undo/redo controls.',
    ],
    steps: [
      {
        title: '1. Load Your Image and Zoom Into the Subject',
        description:
          'Upload your photo on the homepage and use the workspace zoom buttons (up to 250%) so edges around clothing, cars, or furniture are clear and easy to trace.',
      },
      {
        title: '2. Open the Selective Brush Tab',
        description:
          'Click the Selective Brush tab in the right control panel, switch the mode from Off (Pan) to Brush, and pick a color from the curated swatches or custom color picker.',
      },
      {
        title: '3. Paint Smoothly with Size and Opacity Controls',
        description:
          'Set Brush Size between 4px and 120px and tune Brush Opacity between 10% and 100%, then drag across the area you want to recolor. Switch to Eraser or Undo Stroke if you paint over an edge.',
      },
      {
        title: '4. Inspect Split View and Export Cleanly',
        description:
          'Toggle Split Slider or Result view to verify your painted area blends naturally with shadows, then download in full original resolution.',
      },
    ],
    tips: [
      {
        title: 'Use Lower Opacity for Realistic Fabric & Paint',
        description:
          'Setting Brush Opacity around 45–75% lets fabric weaves, metal reflections, and natural creases remain visible underneath your new hue.',
      },
      {
        title: 'Switch Between Pan Mode and Brush Mode',
        description:
          'Zoom in for tight corners using a smaller brush (10–25px), then use Off (Pan) or the workspace Eraser if you need to tidy up outlines.',
      },
      {
        title: 'Pair Brush Edits with Global Contrast',
        description:
          'After painting a selective color onto an item, subtle contrast or temperature tweaks in the Adjust tab help integrate the subject with ambient scene lighting.',
      },
      {
        title: 'Rely on Undo/Redo While Experimenting',
        description:
          'Every stroke is tracked in brush history, so you can undo individual strokes step by step without resetting the whole photo.',
      },
    ],
    faqs: [
      {
        question: 'Does the selective color brush use AI object detection?',
        answer:
          'No. It is a manual painting brush tool rather than automatic AI object segmentation. You paint directly over the part of the photo you want to tint and can refine edges with the eraser and undo tools.',
      },
      {
        question: 'Can I change the color of clothing, hair accents, or a car body?',
        answer:
          'Yes. Because the brush applies color tinting over existing image luminance, it works well for previewing color changes on coats, dresses, cars, and furniture.',
      },
      {
        question: 'What happens if I accidentally paint outside the edges?',
        answer:
          'You can click Undo Stroke to remove your last stroke, switch to the Eraser tool to clean up specific pixels, or click Clear to start fresh.',
      },
      {
        question: 'Are my photos uploaded when I use the brush tool?',
        answer:
          'No. Brush strokes and full-resolution exports are rendered entirely inside your browser with zero uploads and no watermarks.',
      },
    ],
    relatedPaths: ['/product-color-preview', '/private-image-color-changer', '/photo-color-tint'],
  },
  {
    slug: 'product-color-preview',
    path: '/product-color-preview',
    kind: 'tool',
    navLabel: 'Product Color Preview',
    anchorLabel: 'Preview Product Colors Online',
    title: 'Preview Product Colors Online – Fast Colorway Mockups',
    description:
      'Preview product color variations in photos online in seconds. Test quick colorways for apparel, gear, and decor privately in your browser. Try a photo now.',
    canonical: `${SITE_ORIGIN}/product-color-preview`,
    h1: 'Preview Product Colors in Photos Online',
    breadcrumbName: 'Product Color Preview',
    ctaLabel: 'Preview Product Colors in Editor',
    intro: [
      'Before ordering new dye lots, booking a studio reshoot, or building mockups from scratch, online sellers and product designers often just need a fast visual check of how an item looks in an alternate palette. Waiting on heavy desktop workflows slows down simple colorway decisions.',
      'ReColor Image lets you preview product color variations directly in your browser using Hue Rotate, Temperature/Tint shifts, blend-mode Color Washes, and the manual Selective Brush. To set clear expectations: this tool is built for fast colorway previews and tonal exploration—not photorealistic commercial retouching or automated multi-SKU masking. Everything runs privately on your device with instant high-resolution PNG, JPG, and WEBP export.',
    ],
    steps: [
      {
        title: '1. Upload a Product Photo on a Clean Background',
        description:
          'Drop a high-resolution JPG, PNG, or WEBP product photo (up to 25MB) into the homepage editor. Transparent PNG product cutouts keep their transparent alpha channel.',
      },
      {
        title: '2. Test Global Hue or Selective Brush Colorways',
        description:
          'For neutral backgrounds, adjust Hue Rotate in the Adjust tab to cycle across colorways quickly. If the background has color you want to preserve, paint only the product using the Selective Brush.',
      },
      {
        title: '3. Fine-Tune Brightness and Color Intensity',
        description:
          'Use Saturation, Brightness, and Color Intensity sliders—or apply a Color / Soft Light wash in Recolor & Duotone—to approximate richer dark tones or softer pastels.',
      },
      {
        title: '4. Compare Side by Side and Export Variants',
        description:
          'Use Side by Side view to compare the original SKU against your preview colorway, then download cleanly without watermarks for team review.',
      },
    ],
    tips: [
      {
        title: 'Shoot on White or Neutral Gray Backgrounds',
        description:
          'Neutral studio backdrops stay clean when shifting Hue Rotate, making it fast to test multiple shirt, bag, or sneaker colorways in seconds.',
      },
      {
        title: 'Use Selective Brush for Lifestyle Scenes',
        description:
          'When furniture, apparel, or accessories sit inside a colorful room, use the manual Selective Brush at 50–80% opacity instead of shifting the global hue.',
      },
      {
        title: 'Match Contrast Across Variant Mockups',
        description:
          'Bright yellows and dark navies reflect light differently. Adjust Brightness and Contrast slightly after changing hue so your preview looks balanced.',
      },
      {
        title: 'Keep Expections Practical for Catalog Work',
        description:
          'Use ReColor Image for rapid brainstorming, pitch decks, and internal colorway previews; hire dedicated studio retouching when exact Pantone color accuracy is required.',
      },
    ],
    faqs: [
      {
        question: 'Is this meant for final photorealistic e-commerce retouching?',
        answer:
          'ReColor Image is designed for fast colorway previews, tonal testing, and visual brainstorming—not automated AI masking or print-calibrated studio retouching.',
      },
      {
        question: 'Can I preview clothing, shoes, furniture, or accessory colorways?',
        answer:
          'Yes. You can rotate overall hues on clean backgrounds or paint specific product areas manually using the Selective Brush with adjustable opacity.',
      },
      {
        question: 'Will transparent PNG product cutouts keep their transparency?',
        answer:
          'Yes. When you upload a transparent PNG and export as PNG, ReColor Image preserves the original alpha transparency channel.',
      },
      {
        question: 'Are unreleased product photos kept private?',
        answer:
          'Yes. All editing runs locally in your browser via HTML5 Canvas, so unreleased prototypes or catalog photos are never uploaded to any server.',
      },
    ],
    relatedPaths: ['/change-object-color-with-brush', '/photo-color-tint', '/duotone-photo-effect'],
  },
];

export const TRUST_PAGES: ToolOrTrustPage[] = [
  {
    slug: 'about',
    path: '/about',
    kind: 'trust',
    navLabel: 'About',
    title: 'About ReColor Image – Browser-Based Photo Color Tool',
    description:
      'Learn what ReColor Image is, who built it, and why our browser-based HTML5 Canvas photo editor keeps images private on your device. Try the editor free now.',
    canonical: `${SITE_ORIGIN}/about`,
    h1: 'About ReColor Image',
    breadcrumbName: 'About',
    ctaLabel: 'Try ReColor Image Editor',
    intro: [
      'ReColor Image is a free, browser-based image recoloring and tone-adjustment utility built by the RecolorImage Team.',
      'We built ReColor Image because simple color edits—like previewing a vintage film grade, creating a two-tone duotone graphic, adjusting warmth and hue, or brushing a fresh color accent onto part of a photo—should not require installing heavy desktop software, creating an account, or uploading personal photos to remote servers.',
    ],
    sections: [
      {
        heading: 'What ReColor Image Does',
        paragraphs: [
          'The editor gives creators, photographers, students, and small online sellers instant access to 10 curated color presets, granular Brightness, Contrast, Saturation, Hue, Color Intensity, Temperature, and Tint sliders, a customizable Duotone Generator, blend-mode Color Washes, and a manual Selective Brush with eraser and stroke history.',
          'You can compare edits live using Split Slider, Side-by-Side, or Result views and export finished files in PNG (preserving transparency), JPG, or WEBP at original pixel dimensions with zero watermarks.',
        ],
      },
      {
        heading: 'Built Around Browser-Based Processing',
        paragraphs: [
          'Every pixel operation in ReColor Image runs directly inside your web browser using the HTML5 Canvas API and deterministic color math. Your uploaded photos never leave your device or touch a backend storage bucket.',
          'We describe our features honestly: ReColor Image does not run hidden cloud AI pipelines or automatic semantic object detection. Selective recoloring uses straightforward manual brush painting so results remain fast, predictable, and completely private.',
        ],
      },
      {
        heading: 'Who Built It & How to Reach Us',
        paragraphs: [
          'ReColor Image is maintained by the RecolorImage Team with a focus on Core Web Vitals performance, accessibility, and straightforward privacy. If you spot a bug or have feedback on a feature, visit our Contact page or email recolorimage.support@gmail.com.',
        ],
      },
    ],
    relatedPaths: ['/private-image-color-changer', '/contact'],
  },
  {
    slug: 'contact',
    path: '/contact',
    kind: 'trust',
    navLabel: 'Contact',
    title: 'Contact ReColor Image – Support & Feedback',
    description:
      'Get in touch with the RecolorImage Team for support, bug reports, or feedback. Email our team directly for help with browser photo editing. Reach out today.',
    canonical: `${SITE_ORIGIN}/contact`,
    h1: 'Contact ReColor Image',
    breadcrumbName: 'Contact',
    ctaLabel: 'Back to Image Editor',
    contactEmail: 'recolorimage.support@gmail.com',
    intro: [
      'Have a question about ReColor Image, noticed a display or export issue on a specific browser, or want to suggest a helpful improvement? The RecolorImage Team welcomes clear, constructive feedback.',
    ],
    sections: [
      {
        heading: 'Direct Support Email',
        paragraphs: [
          'You can reach us directly by email at recolorimage.support@gmail.com. Because ReColor Image processes images locally in your browser without storing user accounts or image files on a server, please include your browser name, device type (desktop or mobile), and image format (JPG, PNG, or WEBP) if you are reporting a technical issue.',
        ],
      },
      {
        heading: 'Expected Reply Time',
        paragraphs: [
          'Our small team reviews messages Monday through Friday and typically replies within 1 to 2 business days (24 to 48 hours). Response times may be slightly longer over weekends or holidays.',
        ],
      },
      {
        heading: 'Privacy & Data Inquiries',
        paragraphs: [
          'If you have questions regarding our privacy practices, cookies, third-party measurement tools, or advertising partners, please check our Privacy Policy page or write to recolorimage.support@gmail.com with "Privacy Inquiry" in the subject line.',
        ],
      },
    ],
    relatedPaths: ['/privacy-policy', '/about'],
  },
  {
    slug: 'privacy-policy',
    path: '/privacy-policy',
    kind: 'trust',
    navLabel: 'Privacy Policy',
    title: 'Privacy Policy – ReColor Image Local Photo Editor',
    description:
      'Read the ReColor Image Privacy Policy. Photos stay on your device via HTML5 Canvas, with clear details on cookies, analytics, ads, and rights. Review it now.',
    canonical: `${SITE_ORIGIN}/privacy-policy`,
    h1: 'Privacy Policy',
    breadcrumbName: 'Privacy Policy',
    ctaLabel: 'Return to Image Editor',
    contactEmail: 'recolorimage.support@gmail.com',
    lastUpdated: 'December 13, 2026',
    intro: [
      'Your privacy matters. This Privacy Policy explains in plain language how ReColor Image handles your photos, browser storage, cookies, analytics via Google Tag Manager and Google Analytics, and third-party display banner advertising.',
    ],
    sections: [
      {
        heading: '1. Photos Are Processed Locally — Never Uploaded',
        paragraphs: [
          'When you select or drag an image into ReColor Image, your browser reads the file locally in memory using the HTML5 Canvas API. Your photos are processed locally in your browser and are never uploaded to, stored on, or viewed by our servers.',
          'We do not extract or store facial biometric data, personal photo metadata, or edited exports.',
        ],
      },
      {
        heading: '2. Information We Collect (And Do Not Collect)',
        paragraphs: [
          'ReColor Image does not require sign-up or accounts, so we do not collect your name, password, or payment information.',
          'We use Google Tag Manager and Google Analytics to understand overall site traffic and improve performance. These tools may use cookies and collect anonymous usage data such as pages visited, browser and device type, session duration, and approximate location (such as city or country level).',
        ],
      },
      {
        heading: '3. Cookies and Local Browser Storage',
        paragraphs: [
          'ReColor Image may save lightweight preferences in your browser’s localStorage (such as remembering your cookie consent choice) so you are not asked repeatedly.',
          'Google Analytics (loaded through Google Tag Manager) and third-party display banner ads on the site may set or read cookies in accordance with their own privacy notices and your browser settings.',
        ],
      },
      {
        heading: '4. Third-Party Services & Display Banner Ads',
        paragraphs: [
          'We use Google Search Console to monitor search indexing health, Google Tag Manager to manage measurement tags, and Google Analytics to review aggregated usage trends. To keep ReColor Image free, the site shows third-party display banner ads from Adsterra, which may use cookies to deliver and measure banner advertisements in accordance with its own privacy policy.',
        ],
      },
      {
        heading: '5. Your Choices and Rights',
        paragraphs: [
          'You can clear site cookies and localStorage at any time through your web browser settings, block third-party cookies, use Google’s Analytics opt-out browser add-on, or manage personalized ad preferences directly through Google Ads Settings or industry opt-out pages.',
          'Depending on where you live (such as the EEA, UK, or California), you may also have rights to request information about or deletion of any personal data handled by third-party partners. Contact us anytime at recolorimage.support@gmail.com with questions.',
        ],
      },
    ],
    relatedPaths: ['/about', '/contact'],
  },
];

export const ALL_SUBPAGES: ToolOrTrustPage[] = [...TOOL_PAGES, ...TRUST_PAGES];

export function findSubpageByPath(pathname: string): ToolOrTrustPage | undefined {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return ALL_SUBPAGES.find((p) => p.path === normalized);
}
