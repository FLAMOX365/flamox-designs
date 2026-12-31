// #region Imports

import { registerIconSet, setDefaultIconSet, type IIconDefinition } from '@pixel-brewery/mosaik-icons';
import {
    reiconAdd,
    reiconAwardCertificate,
    reiconBookmark,
    reiconBox,
    reiconCalendarDay,
    reiconCall,
    reiconChatRound,
    reiconCheck,
    reiconCheckCircle,
    reiconClipboardCheck,
    reiconClock,
    reiconCookie,
    reiconCrosshairs,
    reiconDocumentDownload,
    reiconEnvelope,
    reiconFilter,
    reiconFlame,
    reiconGlobe,
    reiconGradCap,
    reiconHandshake,
    reiconHeart,
    reiconHome,
    reiconLocation,
    reiconMaximize,
    reiconMenu,
    reiconMinus,
    reiconPlay,
    reiconRulerPen,
    reiconSearch,
    reiconX,
} from '@pixel-brewery/mosaik-icons/reicon';
import { reiconAngleDownFill, reiconAngleLeftFill, reiconAngleRightFill, reiconChevronExpandYFill } from '@pixel-brewery/mosaik-icons/reicon/fill';

// #endregion

/** An open-ended assembly wrench, because Reicon has none. */
const wrench: IIconDefinition = {
    width: 24,
    height: 24,
    body: '<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21.7 4.7c1.2 2.5.6 5.5-1.7 7.2-1.8 1.4-4.1 1.7-6.1.9l-7.6 7.6a2.4 2.4 0 0 1-3.4-3.4l7.6-7.6c-.8-2-.5-4.3.9-6.1 1.7-2.3 4.7-2.9 7.2-1.7l-3.8 3.8 3.1 3.1Z"/><circle cx="4.6" cy="18.7" r=".65" fill="currentColor" stroke="none"/></g>',
};

// The same set, names and symbols as in the portal, but only what the blocks and their Mosaik elements draw: visitors load this file.
registerIconSet('reicon', {
    add: reiconAdd,
    'arrow-left': reiconAngleLeftFill,
    'arrow-right': reiconAngleRightFill,
    awardCertificate: reiconAwardCertificate,
    bookmark: reiconBookmark,
    box: reiconBox,
    calendarDay: reiconCalendarDay,
    call: reiconCall,
    'caret-down': reiconAngleDownFill,
    chat: reiconChatRound,
    checkmark: reiconCheck,
    checkmarkCircle: reiconCheckCircle,
    'chevron-down': reiconAngleDownFill,
    'chevron-expand-y': reiconChevronExpandYFill,
    'chevron-left': reiconAngleLeftFill,
    'chevron-right': reiconAngleRightFill,
    clear: reiconX,
    clipboardCheckmark: reiconClipboardCheck,
    clock: reiconClock,
    close: reiconX,
    cookie: reiconCookie,
    documentArrowDown: reiconDocumentDownload,
    filter: reiconFilter,
    flame: reiconFlame,
    globe: reiconGlobe,
    graduationCap: reiconGradCap,
    handshake: reiconHandshake,
    heart: reiconHeart,
    home: reiconHome,
    locate: reiconCrosshairs,
    location: reiconLocation,
    mail: reiconEnvelope,
    maximize: reiconMaximize,
    menu: reiconMenu,
    minimize: reiconMinus,
    play: reiconPlay,
    rulerPen: reiconRulerPen,
    search: reiconSearch,
    wrench,
});
setDefaultIconSet('reicon');
