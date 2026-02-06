# Using Figma MCP with this project

This project is set up to use the **official Figma MCP** so you can go from design to code without leaving Cursor.

## 1. Make sure Figma MCP is connected in Cursor

You already have Figma in your MCP config. One-time setup:

1. Open **Cursor Settings** → **Features** → **MCP** (or `Ctrl+,` and search “MCP”).
2. Find **Figma** in the list.
3. Click **Connect** next to it and complete the Figma OAuth flow in your browser (**Allow access**).
4. When it says connected, you’re done.

If Figma isn’t in the list, use Figma’s Cursor install link:  
[Figma MCP – Install in Cursor](https://www.figma.com/mcp-catalog/) and choose the Cursor option.

## 2. Use it with your King’s Gambit design

1. In **Figma**, open your King’s Gambit file.
2. Select the **frame or layer** you want to build (e.g. hero, nav, section).
3. **Copy the link** to that node:
   - Right‑click the layer → **Copy link to selection**, or  
   - Share → copy the file URL and add the node ID if needed.
4. In **Cursor**, in this project, paste the link and ask, for example:
   - *“Implement this frame in my landing page: [paste link]”*
   - *“Turn this Figma section into a React component: [paste link]”*

The Figma MCP gives the AI layout, colors, and structure so it can generate matching code in `src/App.jsx` or new components.

## 3. Two Figma-related MCPs in your config

Your `mcp.json` has:

- **Figma** – Official remote MCP (link-based, OAuth). Use this for “paste Figma link → get code.”
- **Framelink MCP for Figma** – Third-party, API-key based. You can keep both or remove “Framelink MCP for Figma” if you only want the official one.

## Requirements

- **Figma plan**: Official Figma MCP is in open beta and may require a **Dev or Full** seat on Professional, Organization, or Enterprise.  
  If Connect doesn’t work, check [Figma MCP availability](https://www.figma.com/mcp-catalog/).

## More

- [Figma MCP – Remote server (Cursor)](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/)
- [Figma MCP – Using the server](https://developers.figma.com/docs/figma-mcp-server/) (link-based prompts, improving output)
