/** Rules for phones. The sizes of the headings match the steps in `emailText`; their letter spacing follows the smaller size. */
export function phoneRules(headingTracking: number): string {
    return [
        '@media (max-width:639px){',
        '.gutter{padding-left:12px!important;padding-right:12px!important}',
        '.px{padding-left:24px!important;padding-right:24px!important}',
        '.cols,.cols>tbody,.cols>tbody>tr{display:block!important;width:100%!important}',
        '.stack{display:block!important;width:100%!important;box-sizing:border-box!important;height:auto!important}',
        '.gap{display:block!important;width:100%!important;height:16px!important}',
        '.mid .stack div{text-align:center!important}',
        '.mid .stack table{margin:0 auto!important}',
        '.pic{width:100%!important;max-width:100%!important}',
        '.edge img{border-radius:0!important}',
        '.label{width:42%!important}',
        '.fact{font-size:14px!important;padding-right:12px!important}',
        '.value{font-size:15px!important}',
        `.h1{font-size:34px!important;line-height:40px!important;letter-spacing:${headingTracking}em!important}`,
        '.h1-long{font-size:27px!important;line-height:34px!important}',
        '.h1-longest{font-size:22px!important;line-height:29px!important}',
        '}',
    ].join('');
}
