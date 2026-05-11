import { HomeMockup } from '@mockups/home';

interface HomePageProps {
  searchParams: { auth?: string; rbac?: string };
}

export default function HomePage({ searchParams }: HomePageProps) {
  const authed = searchParams?.auth !== 'false';

  const rbacParam = searchParams?.rbac;
  const rbac =
    authed && rbacParam
      ? {
          forum: rbacParam.includes('forum'),
          deals: rbacParam.includes('deals'),
          guides: rbacParam.includes('guides'),
        }
      : undefined;

  return <HomeMockup authed={authed} rbac={rbac} />;
}
