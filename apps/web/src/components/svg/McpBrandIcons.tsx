import React, { useState } from 'react';

interface IconProps {
  className?: string;
}

/**
 * Animated Default MCP Server Node Icon
 * Used for arbitrary community MCPs when no official brand logo exists.
 * Features animated rotating trace orbits and sacred saffron bindu node. Zero emojis.
 */
export function AnimatedMcpNodeIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} shrink-0 text-achromatic-ink`}
      aria-label="MCP Server Node"
    >
      <style>{`
        .mcp-orbit {
          transform-origin: 12px 12px;
          animation: mcpOrbit 8s linear infinite;
        }
        .mcp-pulse {
          animation: mcpPulse 2.4s ease-in-out infinite;
          transform-origin: 12px 12px;
        }
        @keyframes mcpOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes mcpPulse {
          0%, 100% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.15); opacity: 1; }
        }
      `}</style>
      {/* Outer Hexagonal Server Matrix */}
      <path
        d="M12 2L20 6.5V17.5L12 22L4 17.5V6.5L12 2Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.35"
      />
      {/* Internal Intersecting Bus Lines */}
      <path
        d="M12 2V12M12 12L20 17.5M12 12L4 17.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.25"
      />
      {/* Orbiting Satellite Node Ring */}
      <g className="mcp-orbit">
        <circle cx="12" cy="5" r="1.3" fill="currentColor" opacity="0.75" />
        <circle cx="18" cy="15.5" r="1.3" fill="currentColor" opacity="0.75" />
        <circle cx="6" cy="15.5" r="1.3" fill="currentColor" opacity="0.75" />
      </g>
      {/* Central Sacred Saffron Processor Core */}
      <circle className="mcp-pulse" cx="12" cy="12" r="2.4" fill="#E85D2A" />
    </svg>
  );
}

/** Official Stripe Icon */
export function StripeIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Stripe">
      <rect width="24" height="24" rx="4" fill="#635BFF" />
      <path
        d="M13.6 9.4c0-.7-.6-1.1-1.6-1.1-1.4 0-3.1.5-4.4 1.3V6.3c1.4-.6 3.1-.9 4.6-.9 3.5 0 5.6 1.7 5.6 4.7 0 4.6-6.3 3.9-6.3 5.9 0 .9.8 1.2 1.9 1.2 1.6 0 3.7-.7 5.1-1.6v3.3c-1.5.7-3.4 1-5.1 1-3.7 0-6.1-1.8-6.1-4.8 0-4.9 6.3-4.1 6.3-5.7z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/** Official GitHub Icon */
export function GitHubIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-label="GitHub">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

/** Official Slack Icon */
export function SlackIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Slack">
      <path d="M5.042 15.165a2.52 2.52 0 0 1-2.52-2.523 2.52 2.52 0 0 1 2.52-2.52h2.52v5.043H5.042z" fill="#E01E5A" />
      <path d="M6.303 8.861a2.52 2.52 0 0 1 2.52-2.522 2.52 2.52 0 0 1 2.52 2.522v6.304H6.303V8.861z" fill="#E01E5A" />
      <path d="M8.823 5.042a2.52 2.52 0 0 1-2.52-2.52 2.52 2.52 0 0 1 2.52-2.522h5.044v2.522a2.52 2.52 0 0 1-2.52 2.52H8.823z" fill="#36C5F0" />
      <path d="M15.126 6.303a2.52 2.52 0 0 1 2.52-2.52 2.52 2.52 0 0 1 2.522 2.52v5.044h-5.043V6.303z" fill="#36C5F0" />
      <path d="M18.916 8.823a2.52 2.52 0 0 1 2.52 2.52 2.52 2.52 0 0 1-2.52 2.52h-2.52V8.823h2.52z" fill="#2EB67D" />
      <path d="M17.655 15.126a2.52 2.52 0 0 1-2.52 2.52 2.52 2.52 0 0 1-2.52-2.52V8.823h5.04v6.303z" fill="#2EB67D" />
      <path d="M15.135 18.916a2.52 2.52 0 0 1 2.52 2.52 2.52 2.52 0 0 1-2.52 2.522H10.09v-2.522a2.52 2.52 0 0 1 2.52-2.52h2.525z" fill="#ECB22E" />
      <path d="M8.832 17.655a2.52 2.52 0 0 1-2.52 2.52 2.52 2.52 0 0 1-2.52-2.52v-5.04h5.04v5.04z" fill="#ECB22E" />
    </svg>
  );
}

/** Official Cloudflare Icon */
export function CloudflareIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-label="Cloudflare">
      <path d="M18.42 10.42c-.44-2.82-2.88-4.96-5.83-4.96-2.55 0-4.73 1.62-5.55 3.91C4.4 9.69 2.41 11.83 2.41 14.4c0 2.87 2.33 5.2 5.2 5.2h10.44c2.61 0 4.73-2.12 4.73-4.73 0-2.43-1.84-4.42-4.36-4.45zm-1.04 7.23H7.61c-1.8 0-3.25-1.45-3.25-3.25 0-1.63 1.2-2.98 2.8-3.21l.66-.09.24-.62C8.65 8.7 10.37 7.4 12.39 7.4c2.25 0 4.14 1.63 4.47 3.84l.15 1 .99.07c1.55.1 2.76 1.39 2.76 2.94 0 1.63-1.33 2.95-2.96 2.95l-.42-.05z" fill="#F38020" />
    </svg>
  );
}

/** Official Linear Icon */
export function LinearIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Linear">
      <rect width="24" height="24" rx="4" fill="#5E6AD2" />
      <path
        d="M6 17.5L17.5 6M6.8 17.5H17.5V6.8"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Official Twilio Icon */
export function TwilioIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Twilio">
      <rect width="24" height="24" rx="4" fill="#F22F46" />
      <circle cx="8.5" cy="8.5" r="2.2" fill="#FFFFFF" />
      <circle cx="15.5" cy="8.5" r="2.2" fill="#FFFFFF" />
      <circle cx="8.5" cy="15.5" r="2.2" fill="#FFFFFF" />
      <circle cx="15.5" cy="15.5" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

/** Official Supabase Icon */
export function SupabaseIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Supabase">
      <rect width="24" height="24" rx="4" fill="#1C1C1C" />
      <path
        d="M13.2 21.5c-.7.9-2.1.4-2.1-.8V13.8H4.6c-.9 0-1.4-1.1-.8-1.7l7.6-9.6c.7-.9 2.1-.4 2.1.8v6.9h6.5c.9 0 1.4 1.1.8 1.7l-7.6 9.6z"
        fill="#3ECF8E"
      />
    </svg>
  );
}

/** Official Resend Icon */
export function ResendIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Resend">
      <rect width="24" height="24" rx="4" fill="#000000" />
      <path
        d="M7 7h5c2.2 0 4 1.8 4 4s-1.8 4-4 4H7V7zm3 6h2c1.1 0 2-.9 2-2s-.9-2-2-2h-2v4zm4 2l3 4h-3.5l-2.5-4h3z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/** Official Docker Icon */
export function DockerIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Docker">
      <rect width="24" height="24" rx="4" fill="#2496ED" />
      <path
        d="M4.5 13.5c.3-1.8 1.8-3.2 3.7-3.2 1.3 0 2.5.7 3.1 1.7.5-.2 1.1-.3 1.7-.3 2.5 0 4.5 2 4.5 4.5 0 .2 0 .4-.1.6 1.4-.4 2.6-1.5 3.1-3 0 0-1.8.8-3.7-.4 1.6-1.8 1.4-3.5 1.4-3.5-1.5-.1-3.2.7-4 1.4-.4-.5-1-.8-1.7-.8-1.2 0-2.3.8-2.6 1.9-.5-.1-1-.1-1.5.1-.3-.6-.9-1.1-1.6-1.1-.8 0-1.5.6-1.8 1.4-.7-.2-1.5 0-2 .6l-.5.6z"
        fill="#FFFFFF"
      />
      <rect x="7" y="7" width="2" height="2" fill="#FFFFFF" />
      <rect x="9.5" y="7" width="2" height="2" fill="#FFFFFF" />
      <rect x="12" y="7" width="2" height="2" fill="#FFFFFF" />
      <rect x="7" y="4.5" width="2" height="2" fill="#FFFFFF" />
      <rect x="9.5" y="4.5" width="2" height="2" fill="#FFFFFF" />
    </svg>
  );
}

/** Official PostgreSQL Icon */
export function PostgresIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="PostgreSQL">
      <rect width="24" height="24" rx="4" fill="#336791" />
      <path
        d="M12 4.5c-3.6 0-6.5 2.7-6.5 6.2 0 1.9.8 3.6 2.1 4.7v3.6c0 .3.2.5.5.5h2.5c.3 0 .5-.2.5-.5v-1.8h1.8c3.6 0 6.5-2.8 6.5-6.3 0-3.6-3.3-6.4-6.9-6.4zm-1.8 11.4H8.8v-2.2c.4.3.9.5 1.4.7v1.5zm1.8-1.8h-1.8v-1.6c.6.1 1.2.2 1.8.2 2.5 0 4.5-1.9 4.5-4.3 0-2.3-2-4.2-4.5-4.2s-4.5 1.9-4.5 4.2c0 .8.2 1.5.7 2.1-.8-.9-1.3-2-1.3-3.3 0-2.8 2.3-5 5.1-5s5.1 2.2 5.1 5-2.3 5.1-5.1 5.1z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/** Official Kubernetes Icon */
export function KubernetesIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Kubernetes">
      <rect width="24" height="24" rx="4" fill="#326CE5" />
      <circle cx="12" cy="12" r="3" stroke="#FFFFFF" strokeWidth="1.5" />
      <path d="M12 4v4M12 16v4M4.5 8l3.5 2M16 14l3.5 2M4.5 16l3.5-2M16 10l3.5-2" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Official 1Password / Security Icon */
export function OnePasswordIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="1Password">
      <rect width="24" height="24" rx="4" fill="#0A85EA" />
      <circle cx="12" cy="12" r="6" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
      <rect x="11.2" y="12" width="1.6" height="3.5" fill="#FFFFFF" />
    </svg>
  );
}

/** Official Neon Icon */
export function NeonIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Neon">
      <rect width="24" height="24" rx="4" fill="#000000" />
      <path d="M6 18L12 6L18 18H6Z" stroke="#00E599" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="12" cy="13" r="1.8" fill="#00E599" />
    </svg>
  );
}

/** Official Snowflake Icon */
export function SnowflakeIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Snowflake">
      <rect width="24" height="24" rx="4" fill="#29B5E8" />
      <path
        d="M12 4v16M5 8l14 8M5 16l14-8M8 6l2 2M14 16l2 2M8 18l2-2M14 8l2-2"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Official Firecrawl / Flame Icon */
export function FirecrawlIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Firecrawl">
      <rect width="24" height="24" rx="4" fill="#FF4500" />
      <path
        d="M12 4.5c.5 2.5 2.5 4 4 6 1.8 2.4 2 5.5.3 7.8-1.7 2.3-4.8 2.7-7 .8-2.2-1.9-2.5-5.2-.7-7.4 1.3-1.6 2.5-3.5 2.4-5.7l1-1.5z"
        fill="#FFFFFF"
      />
      <circle cx="12" cy="15" r="2" fill="#FFA500" />
    </svg>
  );
}

/** Official Vercel Icon */
export function VercelIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-label="Vercel">
      <rect width="24" height="24" rx="4" fill="#000000" />
      <path d="M12 5L19 18H5L12 5Z" fill="#FFFFFF" />
    </svg>
  );
}

/** Official Postman Icon */
export function PostmanIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Postman">
      <rect width="24" height="24" rx="4" fill="#FF6C37" />
      <circle cx="12" cy="9.5" r="3" fill="#FFFFFF" />
      <path d="M6 19.5c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Official Figma Icon */
export function FigmaIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Figma">
      <rect width="24" height="24" rx="4" fill="#1E1E1E" />
      <path d="M9.5 5.5h2.5v4H9.5a2 2 0 1 1 0-4z" fill="#F24E1E" />
      <path d="M12 5.5h2.5a2 2 0 1 1 0 4H12v-4z" fill="#FF7262" />
      <path d="M12 9.5h2.5a2 2 0 1 1 0 4H12v-4z" fill="#1ABCFE" />
      <path d="M9.5 9.5H12v4H9.5a2 2 0 1 1 0-4z" fill="#A259FF" />
      <path d="M9.5 13.5H12v2a2 2 0 1 1-2.5-2z" fill="#0ACF83" />
    </svg>
  );
}

/** Official Spotify Icon */
export function SpotifyIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Spotify">
      <rect width="24" height="24" rx="4" fill="#1DB954" />
      <path
        d="M7 10c3.5-1 7.5-.7 10.5 1M8 13c2.8-.7 6-.4 8.5.8M9 16c2-.5 4.5-.3 6.5.6"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Official DigitalOcean Icon */
export function DigitalOceanIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="DigitalOcean">
      <rect width="24" height="24" rx="4" fill="#0080FF" />
      <path
        d="M12 6.5v11c6.1 0 11-4.9 11-11S18.1 6.5 12 6.5zM6.5 15h2v2h-2zm-2 2h2v2h-2z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/** Official GitLab Icon */
export function GitLabIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="GitLab">
      <rect width="24" height="24" rx="4" fill="#FC6D26" />
      <path d="M12 18.5L6.5 7h11L12 18.5z" fill="#E24329" />
      <path d="M12 18.5L6.5 7H3.5L12 18.5z" fill="#FCA326" />
      <path d="M12 18.5L17.5 7h3L12 18.5z" fill="#FCA326" />
    </svg>
  );
}

/** Official Netlify Icon */
export function NetlifyIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Netlify">
      <rect width="24" height="24" rx="4" fill="#00C7B7" />
      <path
        d="M7 12l5-5 5 5-5 5-5-5zM12 4l3 3-3 3-3-3 3-3zm0 10l3 3-3 3-3-3 3-3z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/** Official MySQL / Database Icon */
export function MysqlIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="MySQL">
      <rect width="24" height="24" rx="4" fill="#00758F" />
      <path
        d="M6 8c0-1.7 2.7-3 6-3s6 1.3 6 3-2.7 3-6 3-6-1.3-6-3zm0 4c0 1.7 2.7 3 6 3s6-1.3 6-3m-12 4c0 1.7 2.7 3 6 3s6-1.3 6-3"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Official Obsidian Icon */
export function ObsidianIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Obsidian">
      <rect width="24" height="24" rx="4" fill="#7C3AED" />
      <path d="M12 4.5l5 4.5-2 9.5-6 1-3-7.5 6-7.5z" fill="#FFFFFF" opacity="0.9" />
    </svg>
  );
}

/** Official Google Icon */
export function GoogleIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Google">
      <rect width="24" height="24" rx="4" fill="#FFFFFF" stroke="#E5DFD5" strokeWidth="1" />
      <path
        d="M18.2 12.2c0-.5-.04-1-.12-1.47H12v2.79h3.48c-.15.8-.6 1.48-1.28 1.93v1.6h2.07c1.21-1.12 1.93-2.76 1.93-4.85z"
        fill="#4285F4"
      />
      <path
        d="M12 18.5c1.76 0 3.23-.58 4.31-1.58l-2.07-1.6c-.58.39-1.33.62-2.24.62-1.72 0-3.18-1.16-3.7-2.73H6.17v1.65A6.5 6.5 0 0 0 12 18.5z"
        fill="#34A853"
      />
      <path
        d="M8.3 13.21a3.9 3.9 0 0 1 0-2.42V9.14H6.17a6.5 6.5 0 0 0 0 5.72l2.13-1.65z"
        fill="#FBBC05"
      />
      <path
        d="M12 7.96c.96 0 1.82.33 2.5 1l1.87-1.87C15.23 6.04 13.76 5.5 12 5.5a6.5 6.5 0 0 0-5.83 3.64l2.13 1.65c.52-1.56 1.98-2.83 3.7-2.83z"
        fill="#EA4335"
      />
    </svg>
  );
}

/** Official Browserbase / Browser Icon */
export function BrowserbaseIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Browserbase">
      <rect width="24" height="24" rx="4" fill="#000000" />
      <rect x="5" y="6" width="14" height="12" rx="2" stroke="#FFFFFF" strokeWidth="1.5" />
      <circle cx="8" cy="9" r="0.8" fill="#FFFFFF" />
      <circle cx="10.5" cy="9" r="0.8" fill="#FFFFFF" />
      <circle cx="13" cy="9" r="0.8" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Mapping of keywords to SimpleIcons CDN slugs (https://cdn.simpleicons.org/)
 * Verified from official Simple Icons catalog matching user-provided platform list.
 */
export const SIMPLE_ICONS_MAP: Record<string, string> = {
  ableton: 'abletonlive',
  alibaba: 'alibabacloud',
  anilist: 'anilist',
  anki: 'anki',
  ankiconnect: 'anki',
  apple: 'apple',
  aseprite: 'aseprite',
  autodesk: 'autodesk',
  inventor: 'autodesk',
  bigquery: 'googlebigquery',
  bilibili: 'bilibili',
  blender: 'blender',
  brave: 'brave',
  chrome: 'googlechrome',
  cloudflare: 'cloudflare',
  colab: 'googlecolab',
  davinci: 'davinciresolve',
  discogs: 'discogs',
  docker: 'docker',
  duckduckgo: 'duckduckgo',
  figma: 'figma',
  firefox: 'firefox',
  gcp: 'googlecloud',
  googlecloud: 'googlecloud',
  gemini: 'googlegemini',
  git: 'git',
  gitlab: 'gitlab',
  googleads: 'googleads',
  hackmd: 'hackmd',
  hetzner: 'hetzner',
  huggingface: 'huggingface',
  hfspace: 'huggingface',
  iterm: 'iterm2',
  iterm2: 'iterm2',
  kubernetes: 'kubernetes',
  k8s: 'kubernetes',
  kubectl: 'kubernetes',
  leetcode: 'leetcode',
  logseq: 'logseq',
  ipfs: 'ipfs',
  keycloak: 'keycloak',
  proxmox: 'proxmox',
  redis: 'redis',
  ollama: 'ollama',
  mermaid: 'mermaid',
  miro: 'miro',
  mysql: 'mysql',
  nginx: 'nginx',
  obsidian: 'obsidian',
  odoo: 'odoo',
  openai: 'openai',
  perplexity: 'perplexity',
  photopea: 'photopea',
  portainer: 'portainer',
  postgresql: 'postgresql',
  postgres: 'postgresql',
  puppeteer: 'puppeteer',
  rancher: 'rancher',
  reddit: 'reddit',
  replicate: 'replicate',
  safari: 'safari',
  salesforce: 'salesforce',
  selenium: 'selenium',
  resend: 'resend',
  sentry: 'sentry',
  snowflake: 'snowflake',
  spotify: 'spotify',
  sqlite: 'sqlite',
  terraform: 'terraform',
  vercel: 'vercel',
  vmware: 'vmware',
  youtube: 'youtube',
};

/**
 * Converts domain-style slugs (e.g. "1forge-com", "ably-io", "bbc-co-uk")
 * into valid domains and returns a high-resolution Google Favicon URL.
 */
export function slugToFaviconUrl(slug: string): string {
  let clean = slug.trim().toLowerCase().replace(/^\/|@/g, '');
  // Replace known multi-part TLDs first
  clean = clean.replace(/-co-uk$/, '.co.uk').replace(/-gov-uk$/, '.gov.uk').replace(/-gov-in$/, '.gov.in');
  // Replace standard TLD suffixes (-com, -io, -net, -org, -dev, -app, etc.)
  let domain = clean.replace(/-([a-z]{2,4})$/, '.$1');
  // If dot still not in domain, default to .com
  if (!domain.includes('.')) {
    domain += '.com';
  }
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
}

/**
 * Extracts GitHub avatar URL from a repository URL
 */
export function githubUrlToAvatar(url?: string): string | null {
  if (!url) return null;
  const match = url.match(/github\.com\/([^/]+)/);
  if (match && match[1]) {
    return `https://github.com/${match[1]}.png?size=128`;
  }
  return null;
}

/**
 * Match built-in inline vector SVGs for instantaneous rendering
 */
export function getInlineBrandIcon(name: string, className = 'w-5 h-5'): React.ReactElement | null {
  const clean = name.toLowerCase().replace(/[^a-z0-9]/g, '');

  if (clean.includes('stripe')) return <StripeIcon className={className} />;
  if (clean.includes('github') || clean === 'gh') return <GitHubIcon className={className} />;
  if (clean.includes('slack')) return <SlackIcon className={className} />;
  if (clean.includes('cloudflare')) return <CloudflareIcon className={className} />;
  if (clean.includes('linear')) return <LinearIcon className={className} />;
  if (clean.includes('twilio')) return <TwilioIcon className={className} />;
  if (clean.includes('supabase')) return <SupabaseIcon className={className} />;
  if (clean.includes('resend')) return <ResendIcon className={className} />;
  if (clean.includes('docker')) return <DockerIcon className={className} />;
  if (clean.includes('postgres') || clean === 'pg' || clean.includes('psql')) return <PostgresIcon className={className} />;
  if (clean.includes('mysql')) return <MysqlIcon className={className} />;
  if (clean.includes('k8s') || clean.includes('kubernetes')) return <KubernetesIcon className={className} />;
  if (clean.includes('1password')) return <OnePasswordIcon className={className} />;
  if (clean.includes('neon')) return <NeonIcon className={className} />;
  if (clean.includes('snowflake')) return <SnowflakeIcon className={className} />;
  if (clean.includes('firecrawl')) return <FirecrawlIcon className={className} />;
  if (clean.includes('vercel')) return <VercelIcon className={className} />;
  if (clean.includes('postman')) return <PostmanIcon className={className} />;
  if (clean.includes('figma')) return <FigmaIcon className={className} />;
  if (clean.includes('spotify')) return <SpotifyIcon className={className} />;
  if (clean.includes('digitalocean')) return <DigitalOceanIcon className={className} />;
  if (clean.includes('gitlab')) return <GitLabIcon className={className} />;
  if (clean.includes('netlify')) return <NetlifyIcon className={className} />;
  if (clean.includes('obsidian')) return <ObsidianIcon className={className} />;
  if (clean.includes('google') && !clean.includes('bigquery') && !clean.includes('ads') && !clean.includes('gemini')) {
    return <GoogleIcon className={className} />;
  }
  if (clean.includes('browserbase')) return <BrowserbaseIcon className={className} />;

  return null;
}

/**
 * Universal MCP Icon Component with Multi-Tier Fallback:
 * 1. High-craft inline SVG vectors for core ecosystem brands.
 * 2. Official SimpleIcons CDN SVG vectors for verified platform list.
 * 3. High-res Google Favicon API for domain-style slugs (1forge-com, ably-io, etc.).
 * 4. GitHub repository avatar for community-built MCPs.
 * 5. Animated high-craft MCP Server Node (No Emojis).
 */
export function McpIcon({
  name = '',
  slug = '',
  title = '',
  githubUrl,
  className = 'w-5 h-5',
}: {
  name?: string;
  slug?: string;
  title?: string;
  githubUrl?: string;
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);

  const identifier = (slug || name || title || '').toLowerCase().trim();
  const cleanId = identifier.replace(/^\/|@/g, '');

  // 1. Instant local inline SVG
  const inline = getInlineBrandIcon(cleanId, className);
  if (inline) return inline;

  // If external image errored, fallback to animated server node icon
  if (imgError) {
    return <AnimatedMcpNodeIcon className={className} />;
  }

  // 2. SimpleIcons CDN match
  for (const [key, iconSlug] of Object.entries(SIMPLE_ICONS_MAP)) {
    if (cleanId.includes(key) || title.toLowerCase().includes(key)) {
      return (
        <img
          src={`https://cdn.simpleicons.org/${iconSlug}`}
          alt=""
          loading="lazy"
          className={`${className} object-contain`}
          onError={() => setImgError(true)}
        />
      );
    }
  }

  // 3. Domain-style slug check (contains -com, -io, -net, -org, etc. or dots)
  if (
    /-(com|io|net|org|app|dev|space|media|info|ai|de|fr|ca|au|in|hu|lu|cz|ms)$/.test(cleanId) ||
    cleanId.includes('-co-uk') ||
    cleanId.includes('.')
  ) {
    return (
      <img
        src={slugToFaviconUrl(cleanId)}
        alt=""
        loading="lazy"
        className={`${className} object-contain rounded-sm`}
        onError={() => setImgError(true)}
      />
    );
  }

  // 4. GitHub avatar
  const ghAvatar = githubUrlToAvatar(githubUrl);
  if (ghAvatar) {
    return (
      <img
        src={ghAvatar}
        alt=""
        loading="lazy"
        className={`${className} object-contain rounded-sm`}
        onError={() => setImgError(true)}
      />
    );
  }

  // 5. Try domain favicon for other alphanumeric slugs (> 2 chars)
  if (cleanId.length > 2 && !cleanId.includes(' ')) {
    return (
      <img
        src={slugToFaviconUrl(cleanId)}
        alt=""
        loading="lazy"
        className={`${className} object-contain rounded-sm`}
        onError={() => setImgError(true)}
      />
    );
  }

  // 6. Default to Animated Server Node (Zero emojis)
  return <AnimatedMcpNodeIcon className={className} />;
}

/**
 * Universal MCP Icon Resolver (Returns React Component)
 */
export function getMcpIcon(name: string, className = 'w-5 h-5'): React.ReactElement {
  return <McpIcon name={name} className={className} />;
}

export default McpIcon;

