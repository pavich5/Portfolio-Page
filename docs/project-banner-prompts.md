# Project banner generation

Generated with the built-in image_gen tool. These are portfolio concept illustrations, not application screenshots.

## OnlineBookSalesPage (archived)

The original banner is in `docs/artwork/project-online-book-sales-page.png`.

The archived variants are `docs/artwork/project-online-book-sales-page-720.webp` and `docs/artwork/project-online-book-sales-page-1440.webp`.

### Final prompt

Use case: ads-marketing. Asset type: portfolio project banner, landscape 1536x1024 (3:2).
Create one finished, polished portfolio banner for the web project "OnlineBookSalesPage", the eBook storefront for The World Behind Your Eyes by Adrian Valcair.
Input images: image 1 is a STYLE reference only, an existing AP Motorworks banner; image 2 is the actual book cover and is a CONTENT reference to preserve faithfully on the depicted book.
Match the existing portfolio's luminous white and very pale ice-blue backdrop, thin flowing white lines, deep cobalt large title on the left, softly tilted premium browser mockup on the right, and refined realistic 3D product rendering. Generous safe margins, clear at small card size.
Text exactly: large two-line title "ONLINE BOOK" / "SALES PAGE"; smaller subtitle "The World Behind Your Eyes".
Main subject: a dimensional upright eBook/book mockup across the lower-left and center, using the ivory and dark forest-green cover design in the reference: the title The World Behind Your Eyes, triangle-eye-globe emblem, and author Adrian Valcair. A slim tablet or reader sits behind the book. Right side: floating browser panel displaying an elegant ivory and forest-green literary storefront with a small book cover, simple reading preview, and restrained checkout button. Maintain the cover's visual identity.
No prices, no ratings, no sales statistics, no invented endorsement, no extra slogans, no watermark. This is a conceptual portfolio illustration, not a literal screenshot.

## Personal project covers

The six charcoal studio illustrations share a 3:2 frame. The site displays the names and links separately so each cover stays readable at small sizes. Each project has a 1536 × 1024 PNG source in `public/assets/` and two WebP exports with the same base name and the suffixes `-720.webp` and `-1440.webp`.

AP Motorworks uses its own standalone prompt without a reference image. For the other covers, combine the shared prompt with the project prompt. For all of those except CreateShorts, insert the reference instructions between the prompts and attach `project-create-shorts.png` as the first image. For GitHub, also attach `project-github-logo.png` as the second image.

### Shared prompt

> Generate a finished standalone portfolio cover. Landscape, exact 3:2 ratio, 1536 × 1024. Full bleed rectangular art, no outer border, no rounded outer corners. A tactile, high-end 3D editorial product still life in a real-looking studio. Carefully lit dark graphite objects with precise satin silver edges, selective pale mint and saturated turquoise teal #39d4c1, deep shaded charcoal background #222226 with soft directional light falling from the upper left. A natural gradient across the seamless charcoal floor and backdrop, subtle cast shadows and understated reflections. Beautiful materials, world-class art direction and precise, uncluttered composition. High contrast, quiet negative space. The main subject spans approximately 78% of the width and 80% of the height. Optically centered with generous safe margins on all sides. Compelling and instantly readable at 320px wide. No typography, no words, no numbers, no marketing copy, no watermark, no people. No big neon glow, no busy tech decoration, no generic stock illustration.

### Reference instructions

> Use the provided CreateShorts cover ONLY as a visual style reference for the lighting, dark graphite seamless studio, rich materials, realistic cast shadows, framing and restrained mint details. Create an entirely different subject as described below. Do not include elements from the reference such as video clips, timeline, landscape, play icon or arrangement of vertical panels.

### CreateShorts

`public/assets/project-create-shorts.png`

> Subject: CreateShorts, a vertical video clipping and editing app. Three tall 9:16 video frames in a shallow dimensional fan, front and center. No phone hardware. Each is a beautiful subtly rounded film still edged with fine graphite and metal. On the central frame: a cinematic mountain peak, dusky alpine evergreens, a turquoise lake and warm peach sunlight hitting the summit. A single crisp white triangular play symbol centered on that image. The two flanking frames are partly behind, slightly angled, showing adjacent moments with the same dark teal lake, sunset and peaks. Make them large and vivid. Across the lower foreground overlapping the frames, place a single horizontal physical miniature video-editing timeline with a machined charcoal frame: an elegant thin band of landscape thumbnails with one mint trim selection and matching handles, a precise seafoam audio waveform underneath, and a single thin white vertical playhead. The timeline should be wide, clearly defined, slightly angled in perspective, with real depth and a soft contact shadow. No other objects.

### Smart Termin

`public/assets/project-smart-termin.png`

> Subject: Smart Termin, appointment booking for salons. Compose a luxurious tabletop salon still life. The hero is a tactile charcoal desk calendar standing upright and turned just slightly in 3/4 perspective with its right edge receding, large brushed steel binding rings across the top, a grid of small softly inset square day tiles with NO writing or digits, and a single clear mint highlighted day. An unmistakable glossy turquoise round confirmation medallion with a crisp raised white checkmark leans against the lower right calendar corner. Across the studio floor in the foreground lay one elegant pair of shiny slightly open professional hairdressing scissors, with two finger loops on the left and blades pointing right, beside a subtle black salon comb. Add one small dusty peach flower for a warm color accent low at left. Use real tangible matte black, silver steel and soft mint materials. A single unified group clearly communicating appointments and beauty. Nothing else.

### Moj Prevoz

`public/assets/project-moj-prevoz.png`

> Subject: Moj Prevoz, a carpool app. A beautiful physical miniature of a city on a slim square charcoal map tile rotated in 3/4 perspective. An elevated three-quarter view of small low-rise stone-gray and charcoal buildings, a river and a tiny bridge. A bold, winding mint green route inlaid into the dark streets travels from a small starting dot at front left, around a bend past one small glossy pearl white four-door compact passenger hatchback with black windows at center-front, pointing toward the left, and ends at one very prominent upright satin turquoise map pin with a circular cutout toward the right rear. Highlight a few warmly lit building windows. The car, the mint route and destination pin should be large and immediately recognizable. Only one pin. Keep the outer edge of the map floating just above the dark floor catching a soft shadow, all objects inside the frame with clear breathing room. The map is the focal point, no smartphone or interface.

### Globetrotter

`public/assets/project-globetrotter.png`

> Subject: Globetrotter, a holiday travel and booking site. A tactile travel still life with three clear objects in a strong diagonal silhouette. A gorgeous large landscape travel postcard with a narrow ivory photographic border is propped up at the back with a very slight tilt, showing a sunlit Mediterranean Greek island scene of white stucco architecture, blue domes, turquoise Aegean sea and peach skies. In front leaning against the left side of the postcard is one smaller dark charcoal leather passport with a simple thin gold foil embossed globe, no writing. In the foreground one beautiful polished ivory and silver model passenger jet with mint teal tail fin swoops across from lower left to upper right, nose pointing right and slightly toward camera, entire realistic wings and two engines visible, resting just above the studio floor, with a soft shadow and reflection. The jet is the hero and the grouping should be compact and effortlessly readable. No extra decorative elements, no labels, no logos.

### AP Motorworks

`public/assets/project-ap-motorworks.png`

> Create one beautiful, cinematic automotive campaign photograph as the entire AP Motorworks portfolio cover. Full bleed 3:2 landscape, 1536 × 1024. One modern Porsche 911 Carrera GTS 992.2 coupe in deep metallic petrol green, a stunning rich dark emerald-teal paint with glowing jade highlights, nearly black in the shadows. Dramatic LOW rear three-quarter view, camera close at rear axle height, rear closest to us on the right, nose pointing away toward the left. Visually commanding, perfectly proportioned full-size real sports car with a low wide stance, sculpted rear haunches, iconic sloping roofline, integrated retracted spoiler, fine black slatted rear deck vents, black center-lock multi-spoke wheels and detailed tire sidewalls, dual black sport exhausts. One razor-sharp continuous glowing ruby red LED taillight strip across the rear with a soft red reflection below on the smooth dark floor. No raised wing. Blank matte-black plate area. Artistic, precisely lit luxury automotive studio shoot, 60 mm lens. A broad diagonal sweep of soft silvery white light coming down from the upper left across a seamless graphite charcoal studio wall and floor behind the car. Delicious long softbox reflections precisely carve out the roofline, shoulder and full rear fender in silver and muted mint, with gentle turquoise light spilling onto the graphite floor. Deep blacks, luminous paint, neutral charcoal backdrop, subtle polished concrete texture, rich shadows. The silhouette must read clearly at small thumbnail size. Center the car optically in the frame, big and bold, filling about 85% of the width. Leave a little space on either side, complete car and tires in frame, very grounded. Just the car. No paint samples, no interface, no text or typography overlays, no watermarks, no other props, no people, no neon set elements, no smoke, no borders. Photoreal, elegant, powerful and restrained.

### GitHub

`public/assets/project-github.png`

> Subject: a developer's GitHub repository collection. A thoughtfully art-directed, premium standing open graphite laptop in a front three-quarter view, slightly angled with right side receding, high-precision brushed metal edges and a black keyboard. On the large near-black screen a prominent single, beautifully sharp white circular GitHub mark (exact silhouette as in reference 2 with cut-out cat, inverted white on dark, omit all letters from the reference), with a restrained pattern of tiny square dark teal and mint contribution tiles along the bottom of the screen. In the foreground, partly overlapping the laptop base at the front right, just three chunky tactile mechanical keycaps at a slight angle, one for each symbol: a charcoal key with a white < sign, a mint key with a dark slash /, and a charcoal key with a white > sign. No other props, no other writing. The laptop screen with the GitHub mark is the focal point and should be fully visible. Render the whole laptop and keycaps within frame. Soft warm rim light and subtle teal reflections.
