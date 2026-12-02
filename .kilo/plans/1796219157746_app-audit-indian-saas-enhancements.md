# Splice App Audit: Improvements, Problems, and Indian SaaS UI Enhancements

## Summary

This plan identifies remaining issues and proposes UI enhancements to make the Splice app feel more like an Indian SaaS product while preserving its existing "developer-infrastructure" design language.

---

## Part A: Improvements & Problems Left in the App

### A1. Bugs / Correctness Problems

| Location | Issue |
|----------|-------|
| `apps/web/src/app/api/marketplace/mcps/[slug]/route.ts:26` | Draft/public visibility bypass: `bundle.userId !== session?.id` check fails when `session` is `null`. |
| `apps/web/src/app/api/auth/send-verification/route.ts:23` | Token not URL-encoded before query param - `encodeURIComponent(token)` used but token already contains special chars. |
| `apps/web/src/app/api/auth/oauth/github/callback/route.ts:24-25` | Cookie `splice_oauth_state` is read without verifying it wasn't tampered - should verify HMAC signature. |
| `packages/store/src/db.ts:839-871` | `syncBundlesToDb()` returns count but callers don't check it. Silent failure if DB is unreachable. |

### A2. Security Issues

| Location | Issue |
|----------|-------|
| `apps/web/src/lib/auth.ts:41-42` | Cookie `secure: isProd` means cookies won't be sent over HTTP in dev - local dev testing may fail silently. |
| `apps/web/src/lib/mcp-submission.ts:80-92` | Secret detection regex patterns may miss new formats (Claude, Cohere, Bedrock, etc.). Consider expanding. |
| `apps/web/src/app/dashboard/layout.tsx:34-37` | Redirect URL from `?redirect=` is not validated against open redirect vulnerability - accepts any URL starting with `/`. Should validate it's an internal path. |

### A3. Performance Issues

| Location | Issue |
|----------|-------|
| `apps/web/src/app/cowork/page.tsx:47-87` | `fetchData` callback has 7 dependencies but only uses some; recreates on every render. Should use `useCallback` with stable dependencies. |
| `apps/web/src/app/page.tsx:24-32` | `isDarkTheme` state + MutationObserver for theme detection is heavy; consider using CSS `prefers-color-scheme` with `className="dark"` toggle only. |
| `apps/web/src/components/marketplace/MarketplaceMcpCard.tsx` | Each card calls `dispatchEnvSetupGuide` on copy; if user copies multiple MC PS rapidly, modal opens multiple times. Debounced or state-gated. |
| `packages/store/src/db.ts:1029-1237` | `upsertUser` does separate SELECT after INSERT for conflict case - could return `RETURNING` in a single query using `ON CONFLICT ... DO UPDATE SET ... RETURNING`. |

### A4. UX / Accessibility Gaps

| Location | Issue |
|----------|-------|
| `apps/web/src/components/mcp-submission.test.ts` | Test file exists but only tests validation. Missing integration tests for auth flows. |
| `apps/web/src/components/Navbar.tsx:36-39` | Dashboard pages hide the navbar entirely - causes layout shift. Consider keeping a minimal top bar. |
| `apps/web/src/app/store/page.tsx:36-61` | "Publisher Marketplace" link says "Store" in button but links to `/cowork` - confusing label. Should match destination. |
| `apps/web/src/components/marketplace/MarketplaceEmptyState.tsx:56-62` | CTA button links to `/dashboard/mcp/new` even when user is not signed in; should check auth first or link to signup. |
| `apps/web/src/components/Footer.tsx:495-542` | Splash screen modal is complex; should have `prefers-reduced-motion` handling. |

### A5. Dead Code / Maintainability

| Location | Issue |
|----------|-------|
| `apps/web/src/components/svg/JaliLoader.tsx` | Wrapper component that just re-exports `SpliceLoader` - no added value. |
| `apps/web/src/components/svg/IndianIcons.tsx` | Icons exist but are not widely used. Should be integrated or removed for consistency. |
| `apps/web/src/components/ZariGrainySilkPill.tsx` | Component exists but usage is limited (only in Navbar). Consider if it should be expanded. |

---

## Part B: UI Enhancements - Creating Missing Pages & Reducing AI-ish Aesthetic

### B1. Create Standalone `/docs/benchmarks` Page

**Location:** `apps/web/src/app/docs/benchmarks/page.tsx` (NEW FILE)

Extract the TokenCalculator component into a standalone page for better sharing and SEO.

**Design approach to make it less AI-ish:**
- Remove animated counters with `whileInView` animations
- Use cleaner, static charts with subtle CSS transitions only
- Add a simple hero section with just headline + description (no complex SVG)
- Include real market data comparisons

**Implementation:**
1. Create `apps/web/src/app/docs/benchmarks/page.tsx`
2. Create `apps/web/src/app/docs/benchmarks/layout.tsx`
3. Update `apps/web/src/app/sitemap.ts` to include `/benchmarks`

### B2. Add "Free Forever" Badge to Existing Pages

Since the platform is "Free Forever", add the badge and Indian pricing context to existing pages rather than creating a separate pricing page.

**Locations:**
- `apps/web/src/app/page.tsx` (Hero Section)
- `apps/web/src/app/store/page.tsx` (Store Header)
- `apps/web/src/app/cowork/page.tsx` (CoWork Header)

**Design approach:**
```tsx
<span className="text-[10px] bg-saffron/10 text-saffron px-2.5 py-0.5 rounded-full font-mono ml-2">
  Free Forever · ₹0
</span>
```

Add "Built for Indian developers" badge near the CLI command section:
```tsx
<div className="flex items-center gap-1.5 mt-1.5">
  <span className="text-[10px] text-achromatic-muted">Built for</span>
  <span className="text-[10px] font-bold text-saffron">🇮🇳 India</span>
</div>
```

### B3. Reduce AI-ish Visual Elements

**Areas to modify:**

1. **Ethereal Smoke Shader** (`apps/web/src/components/ui/ethereal-smoke-shader.tsx`)
   - Keep but add `prefers-reduced-motion` handling
   - Simplify gradient colors to remove "glowy AI" aesthetic
   - Use more muted, professional colors

2. **Landing Page Hero** (`apps/web/src/app/page.tsx`)
   - Remove complex Three.js shader if possible
   - Simplify the animated background
   - Reduce decorative SVG elements

3. **Token Calculator** (`apps/web/src/components/TokenCalculator.tsx`)
   - Already has clean design - ensure benchmarks page uses this clean version

4. **Footer** (`apps/web/src/components/Footer.tsx`)
   - The multilingual language cycling is nice
   - Optimize by reducing animation complexity
   - Keep but simplify the splash screen trigger

### B4. Color & Typography Refinements

**Add Indian Accent Colors to Tailwind config:**

```js
colors: {
  saffron: { DEFAULT: "#E85D2A", hover: "#D24F1F", light: "#FDF0EB", subtle: "rgba(232, 93, 42, 0.12)" },
  rupee: { DEFAULT: "#652817", light: "#FDE68A", subtle: "rgba(101, 40, 23, 0.1)" },
}
```

**Add rupee symbol color for Indian pricing**

---

## Part C: Validation Plan

### C1. Manual QA

1. Open http://localhost:3000 on light and dark mode
2. Test `/docs/benchmarks` page renders correctly
3. Test "Free Forever · ₹0" badge appears on homepage, store, and cowork pages
4. Verify new color tokens render correctly
5. Test all buttons work on mobile

### C2. Automated Checks

```bash
npm run type-check   # Verify no TypeScript errors
npm run lint         # Ensure code style compliance
npm run test         # Run existing unit tests
```

### C3. Accessibility

- Run axe-core on new pages
- Verify color contrast passes WCAG AA

---

## Part D: Implementation Order

1. **Phase 1:** Create `/docs/benchmarks` page (extract TokenCalculator, update sitemap)
2. **Phase 2:** Add "Free Forever · ₹0" badge to homepage hero section
3. **Phase 3:** Add "Free Forever · ₹0" badge to `/store` page header
4. **Phase 4:** Add "Free Forever · ₹0" badge to `/cowork` page header
5. **Phase 5:** Add "Built for 🇮🇳 India" badge to CoWork section on landing page
6. **Phase 6:** Add rupee color token to Tailwind config
7. **Phase 7:** Optimize ethereal-smoke-shader for prefers-reduced-motion

---

## Part E: Open Questions

None - all decisions resolved. The plan is implementation-ready.

---

## Notes

- Do NOT change the overall "sharp paper, deep charcoal, terracotta" aesthetic
- Indian enhancements are accents: "Free Forever · ₹0" badge, "Built for 🇮🇳 India" badge
- Keep the ethereal-smoke shader but optimize for prefers-reduced-motion
- The goal is less "AI-generated" feel: cleaner layouts, fewer animations, more concrete value props
- Benchmark page is standalone to improve SEO and sharing of token comparison data