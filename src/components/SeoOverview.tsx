import React from 'react';

const HOW_TO_STEPS = [
  {
    step: 'Step 1',
    title: 'Upload Your Photo',
    description:
      'Drag and drop a JPG, PNG, or WEBP image (up to 25MB) into the workspace above, or click any sample photo to start right away.',
  },
  {
    step: 'Step 2',
    title: 'Choose a Preset, Brush, or Duotone',
    description:
      'Pick a studio color preset, experiment with our duotone generator, fine-tune hue and temperature sliders, or paint targeted areas with the selective brush.',
  },
  {
    step: 'Step 3',
    title: 'Download in High Resolution',
    description:
      'Preview the live before-and-after result and save your recolored photo in PNG, JPG, or WEBP at full original dimensions with zero watermark.',
  },
];

const KEY_FEATURES = [
  {
    title: 'Real-Time Studio Presets',
    description:
      'Apply 10 curated looks—including Vintage, Cinematic, Cool Marine, Warm Golden, and monochrome—with instant canvas previews.',
  },
  {
    title: 'Duotone Effects & Color Wash',
    description:
      'Use the built-in duotone generator to map shadows and highlights into two custom tones or layer blend-mode color washes.',
  },
  {
    title: 'Selective Brush Tinting',
    description:
      'Paint color directly onto specific items like jackets, cars, or accents using adjustable brush size, opacity, and undo controls.',
  },
  {
    title: 'High-Resolution Export',
    description:
      'Export finished images in lossless PNG, standard JPG, or lightweight WEBP while preserving full native width, height, and PNG transparency.',
  },
  {
    title: '100% Private Browser-Based Processing',
    description:
      'This image color changer runs entirely inside your browser via HTML5 Canvas—your photos are never uploaded to external servers.',
  },
  {
    title: 'No Sign-Up and No Watermark',
    description:
      'Recolor image online immediately with zero account creation, no paywalls, and completely clean watermark-free downloads.',
  },
];

const POPULAR_USES = [
  {
    title: 'Black and White to Color & Monochrome',
    description:
      'Add custom color tints, duotone palettes, and brush accents for black and white to color creative edits, or convert color photos into balanced monochrome.',
  },
  {
    title: 'Change Product & Clothing Color',
    description:
      'Preview new colorways for apparel, sneakers, cars, furniture, and e-commerce product shots before shooting additional catalog photos.',
  },
  {
    title: 'Duotone Posters & Graphic Art',
    description:
      'Turn everyday photography into high-contrast two-tone posters, album covers, and editorial hero banners with custom shadow and highlight colors.',
  },
  {
    title: 'Social Media Visuals',
    description:
      'Standardize feed lighting, boost warmth or coolness, and craft eye-catching thumbnails for social channels in seconds.',
  },
];

const QUICK_FAQS = [
  {
    question: 'Is ReColor Image free to use?',
    answer:
      'Yes. ReColor Image is 100% free to recolor image online with no subscriptions, hidden fees, or sign-up required.',
  },
  {
    question: 'Is it private? Are my photos stored on a server?',
    answer:
      'Yes, it is completely private. All image processing runs locally inside your browser using HTML5 Canvas, so your files never leave your device.',
  },
  {
    question: 'Which image formats are supported?',
    answer:
      'ReColor Image supports JPG, JPEG, PNG (with transparency preservation), and WEBP uploads, with high-resolution downloads in PNG, JPG, and WEBP.',
  },
  {
    question: 'What is the maximum file size?',
    answer:
      'You can upload and edit images up to 25MB directly in your browser without server queue delays.',
  },
  {
    question: 'Does it add a watermark to downloaded images?',
    answer:
      'No. Every photo you export is 100% clean and watermark-free at full original resolution.',
  },
  {
    question: 'Is ReColor Image an AI image recolor tool?',
    answer:
      'No, it is not generative AI. ReColor Image uses color-mapping tools—studio presets, duotone, hue and temperature sliders, and selective brush tint—that run in your browser, so you control exactly how colors change and nothing is uploaded.',
  },
  {
    question: 'Is there a free trial, or do I need to pay?',
    answer:
      'No trial or payment is needed. ReColor Image is completely free to use, with no sign-up and no watermark.',
  },
  {
    question: "Can I recolor a picture or photo online? Is 'recolour' the same thing?",
    answer:
      'Yes, both spellings mean the same thing here; it works on any photo or pic in JPG, PNG, or WEBP.',
  },
];

export const SeoOverview: React.FC = () => {
  return (
    <section
      aria-label="Guide to Recoloring Images Online"
      className="bg-white border-b border-neutral-200 py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
        {/* How to Recolor an Image Online */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
            How to Recolor an Image Online
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-3xl leading-relaxed">
            Use this fast browser-based image color changer to recolor image online in three straightforward steps—no desktop software or sign-up needed.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
            {HOW_TO_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-neutral-200/90 bg-neutral-50/70 p-5"
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-sky-600 mb-1">
                  {item.step}
                </div>
                <h3 className="text-base font-bold text-neutral-900 mb-1.5">{item.title}</h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
            Features
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-3xl leading-relaxed">
            Everything you need for quick color adjustments, duotone effects, and selective tinting directly in your browser.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
            {KEY_FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-neutral-200/90 bg-neutral-50/70 p-5"
              >
                <h3 className="text-sm sm:text-base font-bold text-neutral-900 mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Uses */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
            Popular Uses
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-3xl leading-relaxed">
            Creators, online sellers, and photographers rely on ReColor Image for everyday photo styling and quick color previews.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
            {POPULAR_USES.map((useCase) => (
              <div
                key={useCase.title}
                className="rounded-2xl border border-neutral-200/90 bg-neutral-50/70 p-5"
              >
                <h3 className="text-sm sm:text-base font-bold text-neutral-900 mb-1.5">
                  {useCase.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {useCase.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
            FAQ
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            {QUICK_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-neutral-200/90 bg-neutral-50/70 p-5"
              >
                <h3 className="text-sm sm:text-base font-bold text-neutral-900 mb-1.5">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* More Free Color Tools */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
            More Free Color Tools
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-3xl leading-relaxed">
            Explore dedicated browser tools for duotone graphics, private color edits, selective brush tinting, and product previews.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            <div className="rounded-2xl border border-neutral-200/90 bg-neutral-50/70 hover:border-neutral-900 p-5 transition-colors">
              <h3 className="text-sm sm:text-base font-bold text-neutral-900 mb-1">
                <a href="/duotone-photo-effect" className="hover:text-sky-700 transition-colors">
                  Duotone Photo Effect Maker
                </a>
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Map shadows and highlights to two custom colors for poster and album art.
              </p>
            </div>
            <div className="rounded-2xl border border-neutral-200/90 bg-neutral-50/70 hover:border-neutral-900 p-5 transition-colors">
              <h3 className="text-sm sm:text-base font-bold text-neutral-900 mb-1">
                <a href="/private-image-color-changer" className="hover:text-sky-700 transition-colors">
                  Private Image Color Changer
                </a>
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Recolor photos locally in your browser without uploading files anywhere.
              </p>
            </div>
            <div className="rounded-2xl border border-neutral-200/90 bg-neutral-50/70 hover:border-neutral-900 p-5 transition-colors">
              <h3 className="text-sm sm:text-base font-bold text-neutral-900 mb-1">
                <a href="/photo-color-tint" className="hover:text-sky-700 transition-colors">
                  Add Color Tint to Photo
                </a>
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Apply presets, hue sliders, and blend-mode color overlays in seconds.
              </p>
            </div>
            <div className="rounded-2xl border border-neutral-200/90 bg-neutral-50/70 hover:border-neutral-900 p-5 transition-colors">
              <h3 className="text-sm sm:text-base font-bold text-neutral-900 mb-1">
                <a href="/change-object-color-with-brush" className="hover:text-sky-700 transition-colors">
                  Change Object Color with Brush
                </a>
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Paint targeted areas manually using adjustable size, opacity, and undo.
              </p>
            </div>
            <div className="rounded-2xl border border-neutral-200/90 bg-neutral-50/70 hover:border-neutral-900 p-5 transition-colors">
              <h3 className="text-sm sm:text-base font-bold text-neutral-900 mb-1">
                <a href="/product-color-preview" className="hover:text-sky-700 transition-colors">
                  Preview Product Colors Online
                </a>
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Test fast colorway variations for apparel, gear, and catalog shots.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
