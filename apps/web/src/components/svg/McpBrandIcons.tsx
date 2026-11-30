import React, { useState } from 'react';

interface IconProps {
  className?: string;
}

/**
 * Official Model Context Protocol (Anthropic MCP) Logo
 * Exact official vector geometry from modelcontextprotocol.io
 */
export function OfficialMcpLogo({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="10 10 170 185"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} shrink-0`}
      role="img"
      aria-label="Model Context Protocol"
    >
      <path
        d="M25 97.8528L92.8822 29.9706C102.255 20.598 117.451 20.598 126.823 29.9706V29.9706C136.196 39.3431 136.196 54.5391 126.823 63.9117L75.5581 115.177"
        stroke="currentColor"
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M76.2652 114.47L126.823 63.9117C136.196 54.5391 151.392 54.5391 160.765 63.9117L161.118 64.2652C170.491 73.6378 170.491 88.8338 161.118 98.2063L99.7248 159.6C96.6006 162.724 96.6006 167.789 99.7248 170.913L112.331 183.52"
        stroke="currentColor"
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M109.853 46.9411L59.6482 97.1457C50.2756 106.518 50.2756 121.714 59.6482 131.087V131.087C69.0208 140.459 84.2167 140.459 93.5893 131.087L143.794 80.8822"
        stroke="currentColor"
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Retain alias for backward compatibility
export const AnimatedMcpNodeIcon = OfficialMcpLogo;

/** Official Stripe Icon */
export function StripeIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Stripe">
      <rect width="24" height="24" rx="4.5" fill="#635BFF" />
      <g transform="translate(4.5, 4.5) scale(0.625)">
        <path
          d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z"
          fill="#FFFFFF"
        />
      </g>
    </svg>
  );
}

/** Official GitHub Icon */
export function GitHubIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} shrink-0`} aria-label="GitHub">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
      />
    </svg>
  );
}

/** Official Slack Icon */
export function SlackIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Slack">
      <rect width="3" height="8" x="13" y="2" rx="1.5" fill="#36C5F0" />
      <path d="M19 8.5V10h1.5A1.5 1.5 0 1 0 19 8.5" fill="#36C5F0" />
      <rect width="8" height="3" x="14" y="13" rx="1.5" fill="#2EB67D" />
      <path d="M15.5 19H14v1.5a1.5 1.5 0 1 0 1.5-1.5" fill="#2EB67D" />
      <rect width="3" height="8" x="8" y="14" rx="1.5" fill="#ECB22E" />
      <path d="M5 15.5V14H3.5A1.5 1.5 0 1 0 5 15.5" fill="#ECB22E" />
      <rect width="8" height="3" x="2" y="8" rx="1.5" fill="#E01E5A" />
      <path d="M8.5 5H10V3.5A1.5 1.5 0 1 0 8.5 5" fill="#E01E5A" />
    </svg>
  );
}

/** Official Cloudflare Icon */
export function CloudflareIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} shrink-0`} aria-label="Cloudflare">
      <path
        d="M16.5088 16.8447c.1475-.5068.0908-.9707-.1309-1.3496-.2168-.3721-.5996-.583-1.0771-.583h-7.8545c-.2744 0-.5283-.1465-.6621-.3838-.1338-.2373-.13-.5293.0088-.7627.5342-.8975 1.5146-1.4648 2.584-1.4648h.084c.3281 0 .6191-.2148.7188-.5283.4736-1.4932 1.8721-2.5205 3.4834-2.5205 1.4883 0 2.8057.876 3.3643 2.2354.127.3086.4258.5088.7588.498 1.5176-.0469 2.8535.918 3.25 2.3486.0967.3506.417.5898.7773.582h.4082c1.0664 0 1.9326.8662 1.9326 1.9326 0 .0938-.0068.1875-.0205.2793a.856.856 0 0 0 .8486.9746h.0547c.4336 0 .8018-.3232.8555-.7539.0303-.2432.0469-.4902.0469-.7402 0-2.0742-1.6377-3.7666-3.6934-3.8242-.4092-1.6338-1.7451-2.8809-3.415-3.1816-.3955-.0713-.8008-.1074-1.2139-.1074-1.6113 0-3.084.664-4.1484 1.7373C11.5332 5.0889 9.873 4.2 8.0166 4.2c-3.1494 0-5.748 2.378-6.1084 5.4492C.7979 10.3623 0 11.4551 0 12.748c0 1.7344 1.3418 3.1553 3.0518 3.2793.1846.0137.3711.0205.5586.0205h12.5117c.1377 0 .2656-.0713.3867-.2031z"
        fill="#F38020"
      />
    </svg>
  );
}

/** Official Linear Icon */
export function LinearIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Linear">
      <rect width="24" height="24" rx="4.5" fill="#5E6AD2" />
      <g transform="translate(4.5, 4.5) scale(0.625)">
        <path
          d="M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.623 0 24 5.377 24 12.01a11.982 11.982 0 0 1-4.18 9.104l-1.5-1.5a9.864 9.864 0 0 0 3.56-7.604C21.88 6.55 17.45 2.12 11.99 2.12a9.864 9.864 0 0 0-7.604 3.56l-1.5-1.5ZM.85 7.158l1.5 1.5A9.877 9.877 0 0 0 0 12.01C0 17.45 4.43 21.88 9.87 21.88a9.877 9.877 0 0 0 3.352-.59l1.5 1.5A11.99 11.99 0 0 1 9.87 24C4.248 24 0 18.752 0 12.01c0-1.802.4-3.513 1.12-5.042l-.27.19Z"
          fill="#FFFFFF"
        />
      </g>
    </svg>
  );
}

/** Official OpenAI Icon */
export function OpenAiIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} shrink-0`} aria-label="OpenAI">
      <path
        fillRule="evenodd"
        d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"
      />
    </svg>
  );
}

/** Official Anthropic Icon */
export function AnthropicIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} shrink-0`} aria-label="Anthropic">
      <path d="M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7436l1.3713-3.5513h6.7029l1.3713 3.5513h3.7436L10.222 3.541ZM6.3536 13.9213l2.128-5.5103 2.128 5.5103Z" />
    </svg>
  );
}

/** Official Notion Icon */
export function NotionIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} shrink-0`} aria-label="Notion">
      <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.768c-.42-.326-.98-.7-2.053-.607L3.48 2.095c-.466.046-.56.326-.373.513zm.886 4.068v13.076c0 .746.42 1.026 1.213.98l14.475-.84c.793-.046.98-.56.98-1.166V7.24c0-.606-.233-.933-.84-.886l-14.988.886c-.653.047-.84.373-.84.936zm14.335.886v10.97c0 .42-.187.56-.56.583l-1.073.07c-.42.023-.606-.117-.606-.537V9.756c0-.42.186-.56.606-.583l1.073-.07c.373-.023.56.163.56.583zm-3.824 1.12c0-.42.187-.56.607-.584l.84-.046c.42-.024.606.163.606.583v9.804c0 .42-.186.56-.606.583l-.84.047c-.42.023-.607-.163-.607-.583zm-4.338 0c0-.373.14-.56.513-.583l1.166-.07c.374-.023.56.14.56.513v9.967c0 .373-.186.56-.56.583l-1.166.07c-.373.023-.513-.14-.513-.513zm-2.006-.49c.327-.046.56.094.56.467v9.804c0 .373-.233.56-.56.583l-.933.07c-.327.023-.56-.093-.56-.466V9.814c0-.373.233-.56.56-.583z" />
    </svg>
  );
}

/** Official Shopify Icon */
export function ShopifyIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Shopify">
      <rect width="24" height="24" rx="4.5" fill="#95BF47" />
      <g transform="translate(4.5, 4.5) scale(0.625)">
        <path
          d="M15.337 23.979l7.216-1.561s-2.604-17.613-2.628-17.781c-.024-.168-.16-.279-.319-.279-.16 0-3.155-.008-3.155-.008s-1.845-1.805-2.73-2.673c-.886-.869-2.316-1.677-4.14-1.677-3.484 0-5.185 2.508-5.185 4.532 0 1.58.948 2.378 1.83 2.721.881.344 1.705.518 1.705.518s-.809.845-1.11 1.258c-.301.413-.787 1.346-.787 1.346l-4.52 1.378c-.28.085-.353.256-.378.432l-1.16 8.878 15.261 2.946zm-5.719-17.47c0-.987.797-1.787 1.784-1.787 1.055 0 1.637.747 1.849 1.787h-3.633zm2.593 11.23c-1.396 0-2.285-.824-2.285-1.921 0-1.758 2.016-2.235 3.328-2.502.046-.01.093-.019.141-.028.041.59.034 1.155-.015 1.657-.253 1.554-.672 2.794-1.169 2.794zm2.146-5.836c-1.077.228-2.664.636-2.664 1.657 0 .54.409.885.986.885.556 0 1.139-.46 1.488-1.572.096-.307.159-.636.19-.97z"
          fill="#FFFFFF"
        />
      </g>
    </svg>
  );
}

/** Official Sentry Icon */
export function SentryIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} shrink-0`} aria-label="Sentry">
      <path d="M13.91 2.505c-.873-1.448-2.972-1.448-3.845 0L.302 18.665c-.874 1.448.175 3.332 1.922 3.332h19.528c1.747 0 2.796-1.884 1.922-3.332L13.91 2.505zm-3.328 4.298c.582-.966 1.981-.966 2.564 0l6.98 11.583c.582.966-.117 2.222-1.282 2.222H4.882c-1.165 0-1.864-1.256-1.282-2.222l6.982-11.583z" />
    </svg>
  );
}

/** Official PostHog Icon */
export function PostHogIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} shrink-0`} aria-label="PostHog">
      <path d="M9.854 14.5 5 9.647.854 5.5A.5.5 0 0 0 0 5.854v12.292a.5.5 0 0 0 .5.5H19.5a.5.5 0 0 0 .5-.5v-3.792a.5.5 0 0 0-.854-.354L14.5 19l-4.646-4.5ZM23.854 9.646l-4.5-4.5A.5.5 0 0 0 18.5 5.5v3.793a.5.5 0 0 0 .854.353L24 5l-.146 4.646ZM14.146 5.5 9.5.854A.5.5 0 0 0 8.646 1.207v3.793a.5.5 0 0 0 .854.354L14.146 1l-.146 4.646A.5.5 0 0 0 14.146 5.5Z" />
    </svg>
  );
}

/** Official Twilio Icon */
export function TwilioIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Twilio">
      <circle cx="12" cy="12" r="11" fill="#F22F46" />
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
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Supabase">
      <rect width="24" height="24" rx="4.5" fill="#1C1C1C" />
      <g transform="translate(4.5, 4.5) scale(0.625)">
        <path
          d="M11.9 1.036c-.015-.986-1.26-1.41-1.874-.634L.274 12.757a1.097 1.097 0 0 0 .86 1.779h9.832v8.428c.015.986 1.26 1.41 1.874.634l9.752-12.355a1.097 1.097 0 0 0-.86-1.779H11.9V1.036Z"
          fill="#3ECF8E"
        />
      </g>
    </svg>
  );
}

/** Official Resend Icon */
export function ResendIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Resend">
      <rect width="24" height="24" rx="4.5" fill="#000000" />
      <g transform="translate(4.5, 4.5) scale(0.625)">
        <path
          d="M14.679 0c4.648 0 7.413 2.765 7.413 6.43 0 2.716-1.503 4.894-3.904 5.792L24 24h-4.894l-5.188-10.875H7.72V24H3.072V0h11.607ZM7.72 9.07h6.674c2.252 0 3.328-1.077 3.328-2.64 0-1.615-1.076-2.64-3.328-2.64H7.72v5.28Z"
          fill="#FFFFFF"
        />
      </g>
    </svg>
  );
}

/** Official Docker Icon */
export function DockerIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Docker">
      <rect width="24" height="24" rx="4.5" fill="#2496ED" />
      <g transform="translate(3, 4) scale(0.75)">
        <path
          d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186H8.1a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H5.136a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.928 0h2.12a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m23.754-.08a6.375 6.375 0 00-4.04-4.514 6.845 6.845 0 00-.378-.113.197.197 0 00-.237.108 4.296 4.296 0 01-1.637 1.83 5.378 5.378 0 01-2.905.748H.928a.928.928 0 00-.928.928 8.878 8.878 0 001.272 4.545 10.963 10.963 0 003.58 3.738c2.474 1.571 5.38 2.378 8.406 2.378 8.27 0 10.518-5.753 10.665-6.19a.214.214 0 00-.02-.178.204.204 0 00-.13-.102z"
          fill="#FFFFFF"
        />
      </g>
    </svg>
  );
}

/** Official PostgreSQL Icon */
export function PostgresIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="PostgreSQL">
      <rect width="24" height="24" rx="4.5" fill="#336791" />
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
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Kubernetes">
      <rect width="24" height="24" rx="4.5" fill="#326CE5" />
      <circle cx="12" cy="12" r="3" stroke="#FFFFFF" strokeWidth="1.5" />
      <path d="M12 4v4M12 16v4M4.5 8l3.5 2M16 14l3.5 2M4.5 16l3.5-2M16 10l3.5-2" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Official 1Password / Security Icon */
export function OnePasswordIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="1Password">
      <rect width="24" height="24" rx="4.5" fill="#0A85EA" />
      <circle cx="12" cy="12" r="6" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
      <rect x="11.2" y="12" width="1.6" height="3.5" fill="#FFFFFF" />
    </svg>
  );
}

/** Official Neon Icon */
export function NeonIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Neon">
      <rect width="24" height="24" rx="4.5" fill="#000000" />
      <g transform="translate(4.5, 4.5) scale(0.625)">
        <path d="M24 0V24l-9.365-8.045V24H0V0ZM2.942 21.058H11.7V7.558l9.359 8.04V2.942H2.942Z" fill="#00E599" />
      </g>
    </svg>
  );
}

/** Official Snowflake Icon */
export function SnowflakeIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Snowflake">
      <rect width="24" height="24" rx="4.5" fill="#29B5E8" />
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
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Firecrawl">
      <rect width="24" height="24" rx="4.5" fill="#FF4500" />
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
    <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} shrink-0`} aria-label="Vercel">
      <rect width="24" height="24" rx="4.5" fill="#000000" />
      <path d="M12 5L19 18H5L12 5Z" fill="#FFFFFF" />
    </svg>
  );
}

/** Official Postman Icon */
export function PostmanIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Postman">
      <rect width="24" height="24" rx="4.5" fill="#FF6C37" />
      <circle cx="12" cy="9.5" r="3" fill="#FFFFFF" />
      <path d="M6 19.5c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Official Figma Icon */
export function FigmaIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Figma">
      <rect width="24" height="24" rx="4.5" fill="#1E1E1E" />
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
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Spotify">
      <rect width="24" height="24" rx="4.5" fill="#1DB954" />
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
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="DigitalOcean">
      <rect width="24" height="24" rx="4.5" fill="#0080FF" />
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
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="GitLab">
      <rect width="24" height="24" rx="4.5" fill="#FC6D26" />
      <path d="M12 18.5L6.5 7h11L12 18.5z" fill="#E24329" />
      <path d="M12 18.5L6.5 7H3.5L12 18.5z" fill="#FCA326" />
      <path d="M12 18.5L17.5 7h3L12 18.5z" fill="#FCA326" />
    </svg>
  );
}

/** Official Netlify Icon */
export function NetlifyIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Netlify">
      <rect width="24" height="24" rx="4.5" fill="#00C7B7" />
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
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="MySQL">
      <rect width="24" height="24" rx="4.5" fill="#00758F" />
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
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Obsidian">
      <rect width="24" height="24" rx="4.5" fill="#7C3AED" />
      <path d="M12 4.5l5 4.5-2 9.5-6 1-3-7.5 6-7.5z" fill="#FFFFFF" opacity="0.9" />
    </svg>
  );
}

/** Official Google Icon */
export function GoogleIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Google">
      <rect width="24" height="24" rx="4.5" fill="#FFFFFF" stroke="#E5DFD5" strokeWidth="1" />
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
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Browserbase">
      <rect width="24" height="24" rx="4.5" fill="#000000" />
      <rect x="5" y="6" width="14" height="12" rx="2" stroke="#FFFFFF" strokeWidth="1.5" />
      <circle cx="8" cy="9" r="0.8" fill="#FFFFFF" />
      <circle cx="10.5" cy="9" r="0.8" fill="#FFFFFF" />
      <circle cx="13" cy="9" r="0.8" fill="#FFFFFF" />
    </svg>
  );
}

/** Official ElevenLabs Voice AI Icon */
export function ElevenLabsIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="ElevenLabs">
      <rect width="24" height="24" rx="4.5" fill="#000000" />
      <rect x="9.5" y="4.5" width="2" height="15" rx="1" fill="#FFFFFF" />
      <rect x="13.5" y="4.5" width="2" height="15" rx="1" fill="#FFFFFF" />
    </svg>
  );
}

/** Official Canva Icon */
export function CanvaIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Canva">
      <rect width="24" height="24" rx="4.5" fill="#00C4CC" />
      <path
        d="M14.5 7.5C13.2 7.5 12.1 8.2 11.4 9.1C10.8 7.9 9.5 7.5 8.2 7.5C5.8 7.5 4 9.5 4 12C4 14.5 5.8 16.5 8.2 16.5C9.5 16.5 10.8 16.1 11.4 14.9C12.1 15.8 13.2 16.5 14.5 16.5C17 16.5 19 14.5 19 12C19 9.5 17 7.5 14.5 7.5ZM8.2 14.5C6.9 14.5 5.8 13.4 5.8 12C5.8 10.6 6.9 9.5 8.2 9.5C9.5 9.5 10.6 10.6 10.6 12C10.6 13.4 9.5 14.5 8.2 14.5ZM14.5 14.5C13.2 14.5 12.1 13.4 12.1 12C12.1 10.6 13.2 9.5 14.5 9.5C15.8 9.5 16.9 10.6 16.9 12C16.9 13.4 15.8 14.5 14.5 14.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/** Official Google Stitch UI Icon */
export function StitchIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Stitch">
      <rect width="24" height="24" rx="4.5" fill="#1A1A1A" stroke="#333333" strokeWidth="1" />
      <path d="M6 8h12M6 12h12M6 16h12" stroke="#4285F4" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8 6v12M12 6v12M16 6v12" stroke="#34A853" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2.2" fill="#EA4335" />
    </svg>
  );
}

/** Official AWS Icon */
export function AwsIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="AWS">
      <rect width="24" height="24" rx="4.5" fill="#232F3E" />
      <path
        d="M6.2 14.8c3.2 1.8 7.3 1.8 10.6 0 .3-.2.7.1.5.4-2.1 2.2-6.5 2.8-9.8 1.1-.3-.2-.1-.6.2-.7zm11.2-.5c-.3-.4-1.8-.2-2.5-.1-.2 0-.2-.2 0-.3.8-.6 2.2-.4 2.6.1.4.5.1 1.9-.7 2.5-.2.1-.3 0-.2-.2.3-.7.7-1.7.8-2z"
        fill="#FF9900"
      />
      <path
        d="M6.5 10.5h1.2v3H6.5v-3zm3 0h1.2l1.3 2.5 1.3-2.5h1.2v3h-1v-2l-1.1 2h-.8l-1.1-2v2h-1v-3z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/** Official Databricks Icon */
export function DatabricksIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Databricks">
      <rect width="24" height="24" rx="4.5" fill="#1B1F23" />
      <path
        d="M12 4.5l6.5 3.75v3.75L12 8.25 5.5 12V8.25L12 4.5zm0 5.25l6.5 3.75v3.75L12 13.5 5.5 17.25V13.5L12 9.75zm0 5.25l6.5 3.75v3.75L12 18.75 5.5 22.5V18.75L12 15z"
        fill="#FF3621"
      />
    </svg>
  );
}

/** Official Pinecone Icon */
export function PineconeIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="Pinecone">
      <rect width="24" height="24" rx="4.5" fill="#000000" />
      <path d="M12 4l4 4-4 4-4-4 4-4zm0 6l4 4-4 4-4-4 4-4zm0 6l4 4-4 4-4-4 4-4z" fill="#000000" />
      <path d="M12 5l3 3-3 3-3-3 3-3zm0 5.5l3 3-3 3-3-3 3-3zm0 5.5l3 3-3 3-3-3 3-3z" fill="#10B981" />
    </svg>
  );
}

/** Official SendGrid Icon */
export function SendGridIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`} aria-label="SendGrid">
      <rect width="24" height="24" rx="4.5" fill="#F0F7FF" />
      <rect x="9.33" y="4" width="5.34" height="5.33" fill="#99E1F4" />
      <rect x="14.67" y="4" width="5.33" height="5.33" fill="#1A82E2" />
      <rect x="4" y="9.33" width="5.33" height="5.34" fill="#99E1F4" />
      <rect x="9.33" y="9.33" width="5.34" height="5.34" fill="#00B3E3" />
      <rect x="14.67" y="9.33" width="5.33" height="5.34" fill="#009DD9" />
      <rect x="4" y="14.67" width="5.33" height="5.33" fill="#1A82E2" />
      <rect x="9.33" y="14.67" width="5.34" height="5.33" fill="#009DD9" />
    </svg>
  );
}

/**
 * Mapping of keywords to SimpleIcons CDN slugs (https://cdn.simpleicons.org/)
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
  airtable: 'airtable',
  atlassian: 'atlassian',
  circleci: 'circleci',
  confluence: 'confluence',
  datadog: 'datadog',
  discord: 'discord',
  elasticsearch: 'elasticsearch',
  fly: 'flydotio',
  grafana: 'grafana',
  hubspot: 'hubspot',
  jira: 'jira',
  mailgun: 'mailgun',
  mongodb: 'mongodb',
  pagerduty: 'pagerduty',
  postmark: 'postmark',
  prisma: 'prisma',
  telegram: 'telegram',
};

const PLATFORM_GITHUB_OWNERS = new Set(['postpipe', 'postpipe-official', 'splice-mcp', 'splice']);

/**
 * Converts domain-style slugs (e.g. "1forge-com", "ably-io", "bbc-co-uk")
 * into valid domains and returns a high-resolution Google Favicon URL.
 */
export function slugToFaviconUrl(slug: string): string {
  let clean = slug.trim().toLowerCase().replace(/^\/|@/g, '');
  clean = clean.replace(/-co-uk$/, '.co.uk').replace(/-gov-uk$/, '.gov.uk').replace(/-gov-in$/, '.gov.in');
  let domain = clean.replace(/-([a-z]{2,4})$/, '.$1');
  if (!domain.includes('.')) {
    domain += '.com';
  }
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
}

/**
 * Extracts GitHub avatar URL from a repository URL (ignoring host platform/publisher orgs)
 */
export function githubUrlToAvatar(url?: string): string | null {
  if (!url) return null;
  const match = url.match(/github\.com\/([^/]+)/i);
  if (match && match[1]) {
    const owner = match[1].toLowerCase();
    if (PLATFORM_GITHUB_OWNERS.has(owner)) return null;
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
  if (clean.includes('openai') || clean === 'gpt') return <OpenAiIcon className={className} />;
  if (clean.includes('anthropic') || clean.includes('claude')) return <AnthropicIcon className={className} />;
  if (clean.includes('notion')) return <NotionIcon className={className} />;
  if (clean.includes('shopify')) return <ShopifyIcon className={className} />;
  if (clean.includes('sentry')) return <SentryIcon className={className} />;
  if (clean.includes('posthog')) return <PostHogIcon className={className} />;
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
  if (clean.includes('elevenlabs') || clean.includes('eleven')) return <ElevenLabsIcon className={className} />;
  if (clean.includes('canva')) return <CanvaIcon className={className} />;
  if (clean.includes('stitch')) return <StitchIcon className={className} />;
  if (clean.includes('aws') || clean === 'amazon') return <AwsIcon className={className} />;
  if (clean.includes('databricks')) return <DatabricksIcon className={className} />;
  if (clean.includes('pinecone')) return <PineconeIcon className={className} />;
  if (clean.includes('sendgrid')) return <SendGridIcon className={className} />;
  if (clean.includes('google') || clean.includes('gemini') || clean.includes('gcp') || clean.includes('antigravity')) {
    return <GoogleIcon className={className} />;
  }
  if (clean.includes('browserbase')) return <BrowserbaseIcon className={className} />;
  if (clean === 'mcp' || clean === 'modelcontextprotocol') return <OfficialMcpLogo className={className} />;

  return null;
}

/**
 * Universal MCP Icon Component with Multi-Tier Fallback:
 * 1. High-craft inline SVG vectors for core ecosystem brands.
 * 2. Official SimpleIcons CDN SVG vectors for verified platform list.
 * 3. High-res Google Favicon API for domain-style slugs (1forge-com, ably-io, etc.).
 * 4. GitHub repository avatar for community-built MCPs.
 * 5. Official Model Context Protocol (Anthropic MCP) Logo (Strictly Zero Emojis).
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

  // 1. Instant local inline SVG (authentic brand vectors)
  const inline = getInlineBrandIcon(cleanId, className);
  if (inline) return inline;

  // If external image errored, fallback to Official MCP logo
  if (imgError) {
    return <OfficialMcpLogo className={className} />;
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

  // 6. Default to Official Model Context Protocol (Anthropic MCP) Logo (Strictly Zero Emojis)
  return <OfficialMcpLogo className={className} />;
}

/**
 * Universal MCP Icon Resolver (Returns React Component)
 */
export function getMcpIcon(name: string, className = 'w-5 h-5'): React.ReactElement {
  return <McpIcon name={name} className={className} />;
}

export default McpIcon;
