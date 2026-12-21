import type { GetServerSideProps, NextPage } from 'next';
import { CntrlClient, Page, PageProps, cntrlSdkContext } from '@cntrl-site/sdk-nextjs';
const buildMode = process.env.CNTRL_BUILD_MODE!;

type ParamsWithSlug = {
  slug: string;
};

const CntrlPage: NextPage<PageProps> = (props) => {
  cntrlSdkContext.init(props);
  return (
    <Page {...props} />
  );
}

export const getServerSideProps: GetServerSideProps<PageProps, ParamsWithSlug> = async ({ params }) => {
  const client = new CntrlClient(process.env.CNTRL_API_URL!);
  const originalSlug = params?.slug;
  const slug = Array.isArray(originalSlug) ? originalSlug.join('/') : '';
  const publicApiBase = client.getHostname();
  cntrlSdkContext.setPublicApiBase(publicApiBase);
  const cntrlPageData = await client.getPageData(slug, buildMode === 'self-hosted' ? 'self-hosted' : 'default');
  const sectionData = await cntrlSdkContext.resolveSectionData(cntrlPageData.article.sections);
  const currentPage = cntrlPageData.project.pages.find(page => page.slug === slug);
  const lang = (currentPage?.meta?.enabled ? currentPage.lang : undefined) || cntrlPageData.project.meta.lang;

  return {
    props: {
      ...cntrlPageData,
      sectionData,
      publicApiBase,
      ...(lang ? { lang } : {})
    }
  };
};

export default CntrlPage;
