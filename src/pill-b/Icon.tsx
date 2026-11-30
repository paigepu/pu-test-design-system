import type { ComponentPropsWithoutRef } from 'react';
import arrowRight from './assets/arrow-right.svg?no-inline';
import alertCircle from './assets/alert-circle.svg?no-inline';
import bookmark from './assets/bookmark.svg?no-inline';
import check from './assets/check.svg?no-inline';
import chevronDown from './assets/chevron-down.svg?no-inline';
import chevronLeft from './assets/chevron-left.svg?no-inline';
import chevronRight from './assets/chevron-right.svg?no-inline';
import close from './assets/close.svg?no-inline';
import heart from './assets/heart.svg?no-inline';
import mail from './assets/mail.svg?no-inline';
import menu from './assets/menu.svg?no-inline';
import play from './assets/play.svg?no-inline';
import plus from './assets/plus.svg?no-inline';
import search from './assets/search.svg?no-inline';
import share from './assets/share.svg?no-inline';
import user from './assets/user.svg?no-inline';

const artwork = {
  'chevron-down': chevronDown,
  'chevron-left': chevronLeft,
  'chevron-right': chevronRight,
  'arrow-right': arrowRight,
  search,
  user,
  close,
  menu,
  play,
  check,
  plus,
  'alert-circle': alertCircle,
  mail,
  heart,
  bookmark,
  share,
};

export type IconName = keyof typeof artwork;
export const iconNames = Object.keys(artwork) as IconName[];

export type IconProps = Pick<ComponentPropsWithoutRef<'img'>, 'className'> & {
  name: IconName;
  /** Provide a label when the icon conveys meaning by itself. */
  label?: string;
};

export function Icon({ name, label = '', className }: IconProps) {
  return <img src={artwork[name]} width={24} height={24} alt={label} className={className} />;
}
