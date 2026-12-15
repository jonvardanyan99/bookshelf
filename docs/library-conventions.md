# Library conventions (not in use yet)

Conventions carried over from another project for libraries this project does not use yet. When one of these libraries is added, move its section into `docs/conventions.md` (neutral examples, no project names) and adapt paths.

**Before adding one:** each library here does a job the project already does another way, named at the top of its section. Confirm with the user that it replaces that way (everywhere, or for which part), and update the rules it replaces in `docs/conventions.md` in the same change, so the two never describe the same job differently. Where a section says nothing, `docs/conventions.md` applies: its Typography, Button, icon, spacing and naming rules hold for a library's components too.

## MUI (v7)

Overlaps with: React Aria Components (**Accessible widgets**), the shared `Modal`, `Button` and `TextField`.

- Wrap the app in `StyledEngineProvider enableCssLayer` so Tailwind and MUI share CSS layers (with the App Router, check MUI's Next.js guide for its cache provider first). MUI theme overrides live in `src/styles/theme.ts` (`/* eslint-disable sort-keys */` there, since order matters).
- Override MUI styles with important Tailwind classes, `!` at the end (`font-medium!`).
- Theme defaults — don't duplicate them in components: `Button` is `fullWidth` + `variant="contained"` by default (no `flex-1`/`w-full`); Dialog paper already has 12px radius (no `rounded-[12px]`). `RadioGroup`/`FormGroup`/`Stack` already lay out with flex.
- **Modals** (only if MUI's `Dialog` replaces the shared `Modal`): content wrapper `className="w-modal bg-white p-[24px_32px]"` (add a `--container-modal` token, 672px); header row = title + close button; vertical rhythm `mb-[24px]` between sections (Divider, Tabs, tab content, and `<Loader className="mb-[24px]" />` so loading/loaded states don't jump). Scrollable tab content: `mb-[24px] max-h-[400px] overflow-y-auto pr-[4px]` with the project's thin scrollbar utility.
- Modal props extend MUI's: `interface Props extends Omit<DialogProps, 'onClose'> { onClose: () => void; }`, spreading the rest onto `Dialog`.
- Radio = single choice (`RadioGroup`, no wrapper); checkboxes = multi-choice (wrap `FormControlLabel`s in `div.flex.flex-col`).

## Formik + Yup (forms)

Overlaps with: Server Actions with `useFormAction` and Zod schemas (**Mutations**). Formik needs JavaScript to submit, and the server still has to validate, so it only fits a form whose fields need live client-side validation.

Schema in `src/utils/formSchemas.ts` (messages from the `ERROR_MESSAGES` constant), type in `src/types/formValues.ts` as `Yup.InferType<typeof schema>`. Use `useFormik<XFormValues>({ initialValues, onSubmit, validateOnMount: true, validationSchema })` and wire fields with `error={Boolean(formik.touched.f) && Boolean(formik.errors.f)}` / `helperText={formik.touched.f ? formik.errors.f : null}` (MUI's `TextField` props; the shared `TextField` takes `errors`). Never keep the same form's schema in both Yup and Zod.

## Redux Toolkit + RTK Query (state and API)

Overlaps with: Server Components and the shared request helpers (**Services**), TanStack Query (**Client data fetching**) and the toast library (**Feedback**). RTK Query and TanStack Query do the same job: use one of them, never both.

- Store in `src/store/`: `configureStore`, rootReducer with redux-persist (persist only what must survive reloads), `hooks.ts` exporting `useAppDispatch` / `useAppSelector`; slices in `src/store/slices/`. With the App Router, create the store per request in a client provider, never as a module-level global, as Redux's Next.js guide shows.
- API in `src/services/rtkQuery/`: `index.ts` = `createApi`, `tags.ts` = `TAGS`; one folder per domain with `index.ts` (`injectEndpoints`) + `types.ts` (`<Name>Variables` / `<Name>Response` interfaces).
- Endpoints are **alphabetical** inside `endpoints`; generated hooks are **appended to the end** of the export destructuring — never re-sort the existing export list.
- Request objects use `{ body, method, params, url }`; URLs/params match the backend's casing. Arrays are serialized `qs` repeat-style.
- Cache: declare `providesTags` / `invalidatesTags` (add new tag names to `tags.ts`). Never invalidate manually via `dispatch(api.util.invalidateTags(...))` in components.
- Reuse existing endpoints when they cover the data.
- Show `<Loader />` for `query.isLoading`; read data as `query.data?.data…` when responses wrap the payload in `data`.
- Mutations in components, with the project's toasts and their messages from `src/constants/toasts.ts`:

```ts
try {
  await someMutation(args).unwrap();
  toast.success(message);
} catch {
  toast.error(TOAST_ERROR_MESSAGES.unexpected);
}
```
