import {
  Danish, Dutch, English, French,
  German, Italian, Japan, Korean, Polish,
  Portuguese, Spanish, Swedish, Turkish,
} from '@/icons';
import { LanguageOption } from './HypeLanguageDropdown.styles';

export const languages: LanguageOption[] = [
  { code: 'En', label: 'English', icon: <English /> },
  { code: 'De', label: 'German', icon: <German /> },
  { code: 'Fr', label: 'French', icon: <French /> },
  { code: 'Es', label: 'Spanish', icon: <Spanish /> },
  { code: 'Pt', label: 'Portuguese', icon: <Portuguese /> },
  { code: 'Dk', label: 'Danish', icon: <Danish /> },
  { code: 'It', label: 'Italian', icon: <Italian /> },
  { code: 'Nl', label: 'Dutch', icon: <Dutch /> },
  { code: 'Pl', label: 'Polish', icon: <Polish /> },
  { code: 'Se', label: 'Swedish', icon: <Swedish /> },
  { code: 'Tr', label: 'Turkish', icon: <Turkish /> },
  { code: 'Kr', label: 'Korean', icon: <Korean /> },
  { code: 'Jp', label: 'Japan', icon: <Japan /> },
];