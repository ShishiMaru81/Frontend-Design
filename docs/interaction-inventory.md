# Interaction inventory

The source shows the following controls and initial states. The exported Home frame has one authored prototype interaction. The header switch has an on-click Smart Animate transition of approximately 639 ms with a gentle spring. Its target ID does not resolve to another frame in the supplied draft. The visible layer hyperlink fields contain no populated destinations. Source layer specification (local Figma export)

| Control | Evidence in the source | Planned implementation and verification |
| --- | --- | --- |
| Header navigation | Home, Service, API, About Us, Contact Us, Blog and Sign Up are visible | Use anchors for corresponding on-page sections and verify destinations for account or external links. Provide a compact navigation disclosure with focus and Escape handling |
| Header switch | 62 × 32 control, dark scene shown, prototype target unresolved | Match the initial Figma appearance. Define the alternate appearance when implementing the theme behavior and document the design assumption |
| Hero, CTA and footer links | Sign In, Create An Account, Get In Touch, Starting Prices and other labeled actions | Resolve each source label to its intended destination. Account and payment buttons require the intended routes for functional release |
| Service selector | 13 platform tabs. Facebook has the supplied selected treatment and visible panel | Make platform selection change the active tab and panel. Reuse the source platform imagery and supplied copy |
| Order workflow CTAs | Five step cards with Sign Up, Add Funds, Browse Our Services, Place Your Order and Get Result | Link to the corresponding in-page content or verified destination |
| Two feature strips | Each has three supplied cards and visible previous and next controls | Connect controls and position to actual card navigation, including narrow layout and keyboard behavior |
| Audience disclosure | Six rows. Digital Marketing Agencies is open and has the only supplied answer text in this selector | Keep the first row open initially and provide accessible expand and collapse behavior. Additional answer copy needs source confirmation |
| Testimonials | Visible horizontally clipped reviews and a progress indicator | Connect progress to the active scroll position. Verify focus and manual navigation |
| FAQ disclosure | Seven rows. What is an SMM panel? is open and has the only supplied answer text in the FAQ | Preserve the initial state and native keyboard behavior. Additional answer copy needs source confirmation |
| Blog previews | Three Read More links and a View Our All Blog Post button | Preserve the labels and use verified article or index destinations |
| Social, contact and legal links | Visible footer controls and the email label `info@dummy.com` | Preserve the artwork and labels. Confirm production addresses and URLs before assigning external destinations |

Use CSS transitions for simple pointer feedback and focus treatments. Use Framer Motion where coordinated transitions improve spatial continuity. Keep reading and keyboard interactions immediate, gate hover motion to fine pointers, and honor reduced motion. Keep the first visual state identical to the source for comparison. [Material 3 interaction guidance](https://m3.material.io/foundations/)
