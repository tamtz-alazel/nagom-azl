<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the site as one Arabic RTL landing route with hash-section navigation, because the requested experience is explicitly a single scrolling page.
- Use GITHUB_PAGES=true for static prerendered deployment at /nagom-azl/ and derive router/asset paths from Vite's base; normal Lovable deployments retain the root path and server runtime.
- Resolve the public GA4 measurement destination through a server function in the root loader so runtime secrets and static prerendering use the same path; expose no other environment values.
