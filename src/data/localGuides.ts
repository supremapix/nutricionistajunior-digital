import { RMC_GUIDE_CONTENT_D } from './rmcGuideContentD';
import { RMC_GUIDE_CONTENT_E } from './rmcGuideContentE';
import { RMC_GUIDE_CONTENT_F } from './rmcGuideContentF';
import { RMC_CITY_CONTENT } from './rmcCityContent';
import { SC_GUIDE_CONTENT } from './scGuideContent';
import { SP_GUIDE_CONTENT } from './spGuideContent';
import { RS_GUIDE_CONTENT } from './rsGuideContent';
import { RJ_GUIDE_CONTENT } from './rjGuideContent';
import { MG_GUIDE_CONTENT } from './mgGuideContent';
import { ES_GUIDE_CONTENT } from './esGuideContent';
import { BA_GUIDE_CONTENT } from './baGuideContent';
import { PE_GUIDE_CONTENT } from './peGuideContent';
import { CE_GUIDE_CONTENT } from './ceGuideContent';
import { RN_GUIDE_CONTENT } from './rnGuideContent';
import { PB_GUIDE_CONTENT } from './pbGuideContent';
import { AL_GUIDE_CONTENT } from './alGuideContent';
import { SE_GUIDE_CONTENT } from './seGuideContent';
import { PI_GUIDE_CONTENT } from './piGuideContent';
import { MA_GUIDE_CONTENT } from './maGuideContent';
import { TO_GUIDE_CONTENT } from './toGuideContent';
import { PA_GUIDE_CONTENT } from './paGuideContent';
import { AM_GUIDE_CONTENT } from './amGuideContent';
import { RMC_GUIDE_META } from './rmcGuideMeta';
import { RMC_GUIDE_CONTENT_A } from './rmcGuideContentA';
import { RMC_GUIDE_CONTENT_B } from './rmcGuideContentB';
import { RMC_GUIDE_CONTENT_C } from './rmcGuideContentC';
import { LOCAL_GUIDE_META } from './localGuideMeta';
import { LOCAL_GUIDE_CONTENT_A } from './localGuideContentA';
import { LOCAL_GUIDE_CONTENT_B } from './localGuideContentB';
export interface LocalGuideContent {
  heading: string;
  scenario: string;
  explanation: string;
  practicalStep: string;
  faq: { question: string; answer: string }[];
  insightQuestion: string;
  insightAnswer: string;
  insightStep: string;
}
export interface LocalGuide extends LocalGuideContent {
  name: string;
  kind: string;
  municipality: string;
  state?: string;
  route: string;
  source?: string | null;
  geographyNote: string;
  regional?: string[];
  officialParent?: string;
  parentOfficialName?: string;
  parentRoute?: string;
}
const articles: Record<string, LocalGuideContent> = {...LOCAL_GUIDE_CONTENT_A, ...LOCAL_GUIDE_CONTENT_B, ...RMC_GUIDE_CONTENT_A, ...RMC_GUIDE_CONTENT_B, ...RMC_GUIDE_CONTENT_C, ...RMC_GUIDE_CONTENT_D, ...RMC_GUIDE_CONTENT_E, ...RMC_GUIDE_CONTENT_F, ...RMC_CITY_CONTENT, ...SC_GUIDE_CONTENT, ...SP_GUIDE_CONTENT, ...RS_GUIDE_CONTENT, ...RJ_GUIDE_CONTENT, ...MG_GUIDE_CONTENT, ...ES_GUIDE_CONTENT, ...BA_GUIDE_CONTENT, ...PE_GUIDE_CONTENT, ...CE_GUIDE_CONTENT, ...RN_GUIDE_CONTENT, ...PB_GUIDE_CONTENT, ...AL_GUIDE_CONTENT, ...SE_GUIDE_CONTENT, ...PI_GUIDE_CONTENT, ...MA_GUIDE_CONTENT, ...TO_GUIDE_CONTENT, ...PA_GUIDE_CONTENT, ...AM_GUIDE_CONTENT};
export const LOCAL_GUIDES: LocalGuide[] = [...LOCAL_GUIDE_META, ...RMC_GUIDE_META].map(meta => {
  const content = articles[meta.route];
  if (!content) throw new Error(`Conteúdo local ausente: ${meta.route}`);
  return {...meta, ...content};
});
export const getLocalGuide = (path: string) => LOCAL_GUIDES.find(item => item.route === (path.split(/[?#]/)[0].toLowerCase().replace(/\/+$/, '') || '/'));
