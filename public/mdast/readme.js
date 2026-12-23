export default {
  type: 'root',
  children: [
    {
      type: 'heading',
      depth: 1,
      children: [
        {
          type: 'link',
          title: null,
          url: 'https://rubico.land/',
          children: [
            {
              type: 'text',
              value: 'Rubico',
              position: {
                start: { line: 1, column: 4, offset: 3 },
                end: { line: 1, column: 10, offset: 9 }
              }
            }
          ],
          position: {
            start: { line: 1, column: 3, offset: 2 },
            end: { line: 1, column: 33, offset: 32 }
          }
        }
      ],
      position: {
        start: { line: 1, column: 1, offset: 0 },
        end: { line: 1, column: 33, offset: 32 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'image',
          title: null,
          url: 'https://rubico.land/assets/rubico-logo-3-3-300.jpg',
          alt: 'rubico',
          position: {
            start: { line: 2, column: 1, offset: 33 },
            end: { line: 2, column: 62, offset: 94 }
          }
        }
      ],
      position: {
        start: { line: 2, column: 1, offset: 33 },
        end: { line: 2, column: 62, offset: 94 }
      }
    },
    {
      type: 'blockquote',
      children: [
        {
          type: 'paragraph',
          children: [
            {
              type: 'text',
              value: 'a shallow river in northeastern Italy, just south of Ravenna',
              position: {
                start: { line: 3, column: 3, offset: 97 },
                end: { line: 3, column: 63, offset: 157 }
              }
            }
          ],
          position: {
            start: { line: 3, column: 3, offset: 97 },
            end: { line: 3, column: 63, offset: 157 }
          }
        }
      ],
      position: {
        start: { line: 3, column: 1, offset: 95 },
        end: { line: 3, column: 63, offset: 157 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'Source code: ',
          position: {
            start: { line: 5, column: 1, offset: 159 },
            end: { line: 5, column: 14, offset: 172 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://github.com/a-synchronous/rubico',
          children: [
            {
              type: 'text',
              value: 'GitHub',
              position: {
                start: { line: 5, column: 15, offset: 173 },
                end: { line: 5, column: 21, offset: 179 }
              }
            }
          ],
          position: {
            start: { line: 5, column: 14, offset: 172 },
            end: { line: 5, column: 63, offset: 221 }
          }
        },
        {
          type: 'text',
          value: ' |\nLicense: ',
          position: {
            start: { line: 5, column: 63, offset: 221 },
            end: { line: 6, column: 10, offset: 233 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://cloutsworld.com/en-us/legal/license/cfoss',
          children: [
            {
              type: 'text',
              value: 'CFOSS',
              position: {
                start: { line: 6, column: 11, offset: 234 },
                end: { line: 6, column: 16, offset: 239 }
              }
            }
          ],
          position: {
            start: { line: 6, column: 10, offset: 233 },
            end: { line: 6, column: 68, offset: 291 }
          }
        }
      ],
      position: {
        start: { line: 5, column: 1, offset: 159 },
        end: { line: 6, column: 68, offset: 291 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'image',
          title: null,
          url: 'https://github.com/a-synchronous/rubico/workflows/Node.js%20CI/badge.svg',
          alt: 'Node.js CI',
          position: {
            start: { line: 8, column: 1, offset: 293 },
            end: { line: 8, column: 88, offset: 380 }
          }
        },
        {
          type: 'text',
          value: '\n',
          position: {
            start: { line: 8, column: 88, offset: 380 },
            end: { line: 9, column: 1, offset: 381 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://codecov.io/gh/a-synchronous/rubico',
          children: [
            {
              type: 'image',
              title: null,
              url: 'https://codecov.io/gh/a-synchronous/rubico/branch/master/graph/badge.svg',
              alt: 'codecov',
              position: {
                start: { line: 9, column: 2, offset: 382 },
                end: { line: 9, column: 86, offset: 466 }
              }
            }
          ],
          position: {
            start: { line: 9, column: 1, offset: 381 },
            end: { line: 9, column: 131, offset: 511 }
          }
        },
        {
          type: 'text',
          value: '\n',
          position: {
            start: { line: 9, column: 131, offset: 511 },
            end: { line: 10, column: 1, offset: 512 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://www.npmjs.com/package/rubico',
          children: [
            {
              type: 'image',
              title: null,
              url: 'https://img.shields.io/npm/v/rubico.svg?style=flat',
              alt: 'npm version',
              position: {
                start: { line: 10, column: 2, offset: 513 },
                end: { line: 10, column: 68, offset: 579 }
              }
            }
          ],
          position: {
            start: { line: 10, column: 1, offset: 512 },
            end: { line: 10, column: 107, offset: 618 }
          }
        }
      ],
      position: {
        start: { line: 8, column: 1, offset: 293 },
        end: { line: 10, column: 107, offset: 618 }
      }
    },
    {
      type: 'heading',
      depth: 2,
      children: [
        {
          type: 'text',
          value: '[A]synchronous Functional Programming',
          position: {
            start: { line: 12, column: 4, offset: 623 },
            end: { line: 12, column: 41, offset: 660 }
          }
        }
      ],
      position: {
        start: { line: 12, column: 1, offset: 620 },
        end: { line: 12, column: 41, offset: 660 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'A program is a tree of synchronous or asynchronous functions.',
          position: {
            start: { line: 14, column: 1, offset: 662 },
            end: { line: 14, column: 62, offset: 723 }
          }
        }
      ],
      position: {
        start: { line: 14, column: 1, offset: 662 },
        end: { line: 14, column: 62, offset: 723 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'A program can be a combination of programs from different paradigms.',
          position: {
            start: { line: 16, column: 1, offset: 725 },
            end: { line: 16, column: 69, offset: 793 }
          }
        }
      ],
      position: {
        start: { line: 16, column: 1, offset: 725 },
        end: { line: 16, column: 69, offset: 793 }
      }
    },
    {
      type: 'code',
      lang: 'javascript',
      meta: '[playground]',
      value: 'const { pipe, map, filter } = rubico\n' +
        '\n' +
        'const isOdd = number => number % 2 == 1\n' +
        '\n' +
        'const asyncSquare = async number => number ** 2\n' +
        '\n' +
        'const numbers = [1, 2, 3, 4, 5]\n' +
        '\n' +
        'pipe(\n' +
        '  numbers, \n' +
        '  filter(isOdd),\n' +
        '  map(asyncSquare),\n' +
        '  console.log,\n' +
        ')',
      position: {
        start: { line: 18, column: 1, offset: 795 },
        end: { line: 33, column: 4, offset: 1058 }
      }
    },
    {
      type: 'heading',
      depth: 2,
      children: [
        {
          type: 'text',
          value: 'Installation',
          position: {
            start: { line: 35, column: 4, offset: 1063 },
            end: { line: 35, column: 16, offset: 1075 }
          }
        }
      ],
      position: {
        start: { line: 35, column: 1, offset: 1060 },
        end: { line: 35, column: 16, offset: 1075 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'link',
          title: null,
          url: 'https://cdn.jsdelivr.net/npm/rubico/index.js',
          children: [
            {
              type: 'text',
              value: 'Core build',
              position: {
                start: { line: 36, column: 2, offset: 1077 },
                end: { line: 36, column: 12, offset: 1087 }
              }
            }
          ],
          position: {
            start: { line: 36, column: 1, offset: 1076 },
            end: { line: 36, column: 59, offset: 1134 }
          }
        },
        {
          type: 'text',
          value: ' (',
          position: {
            start: { line: 36, column: 59, offset: 1134 },
            end: { line: 36, column: 61, offset: 1136 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://cdn.jsdelivr.net/npm/rubico/dist/rubico.min.js',
          children: [
            {
              type: 'text',
              value: '~8.3 kB minified and gzipped',
              position: {
                start: { line: 36, column: 62, offset: 1137 },
                end: { line: 36, column: 90, offset: 1165 }
              }
            }
          ],
          position: {
            start: { line: 36, column: 61, offset: 1136 },
            end: { line: 36, column: 147, offset: 1222 }
          }
        },
        {
          type: 'text',
          value: ') ',
          position: {
            start: { line: 36, column: 147, offset: 1222 },
            end: { line: 36, column: 149, offset: 1224 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://cdn.jsdelivr.net/npm/rubico/dist/Transducer.js',
          children: [
            {
              type: 'text',
              value: 'Transducer module',
              position: {
                start: { line: 36, column: 150, offset: 1225 },
                end: { line: 36, column: 167, offset: 1242 }
              }
            }
          ],
          position: {
            start: { line: 36, column: 149, offset: 1224 },
            end: { line: 36, column: 224, offset: 1299 }
          }
        },
        {
          type: 'text',
          value: ' (',
          position: {
            start: { line: 36, column: 224, offset: 1299 },
            end: { line: 36, column: 226, offset: 1301 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://cdn.jsdelivr.net/npm/rubico/dist/Transducer.min.js',
          children: [
            {
              type: 'text',
              value: '~1.7kb minified and gzipped',
              position: {
                start: { line: 36, column: 227, offset: 1302 },
                end: { line: 36, column: 254, offset: 1329 }
              }
            }
          ],
          position: {
            start: { line: 36, column: 226, offset: 1301 },
            end: { line: 36, column: 315, offset: 1390 }
          }
        },
        {
          type: 'text',
          value: ')',
          position: {
            start: { line: 36, column: 315, offset: 1390 },
            end: { line: 36, column: 316, offset: 1391 }
          }
        }
      ],
      position: {
        start: { line: 36, column: 1, offset: 1076 },
        end: { line: 36, column: 316, offset: 1391 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'with ',
          position: {
            start: { line: 38, column: 1, offset: 1393 },
            end: { line: 38, column: 6, offset: 1398 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://docs.npmjs.com/downloading-and-installing-node-js-and-npm',
          children: [
            {
              type: 'text',
              value: 'npm',
              position: {
                start: { line: 38, column: 7, offset: 1399 },
                end: { line: 38, column: 10, offset: 1402 }
              }
            }
          ],
          position: {
            start: { line: 38, column: 6, offset: 1398 },
            end: { line: 38, column: 78, offset: 1470 }
          }
        },
        {
          type: 'text',
          value: ':',
          position: {
            start: { line: 38, column: 78, offset: 1470 },
            end: { line: 38, column: 79, offset: 1471 }
          }
        }
      ],
      position: {
        start: { line: 38, column: 1, offset: 1393 },
        end: { line: 38, column: 79, offset: 1471 }
      }
    },
    {
      type: 'code',
      lang: 'bash',
      meta: null,
      value: 'npm i rubico',
      position: {
        start: { line: 39, column: 1, offset: 1472 },
        end: { line: 41, column: 4, offset: 1496 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'with ',
          position: {
            start: { line: 43, column: 1, offset: 1498 },
            end: { line: 43, column: 6, offset: 1503 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://bun.com/',
          children: [
            {
              type: 'text',
              value: 'bun',
              position: {
                start: { line: 43, column: 7, offset: 1504 },
                end: { line: 43, column: 10, offset: 1507 }
              }
            }
          ],
          position: {
            start: { line: 43, column: 6, offset: 1503 },
            end: { line: 43, column: 29, offset: 1526 }
          }
        },
        {
          type: 'text',
          value: ':',
          position: {
            start: { line: 43, column: 29, offset: 1526 },
            end: { line: 43, column: 30, offset: 1527 }
          }
        }
      ],
      position: {
        start: { line: 43, column: 1, offset: 1498 },
        end: { line: 43, column: 30, offset: 1527 }
      }
    },
    {
      type: 'code',
      lang: 'bash',
      meta: null,
      value: 'bun i rubico',
      position: {
        start: { line: 44, column: 1, offset: 1528 },
        end: { line: 46, column: 4, offset: 1552 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'require Rubico with Node.js ',
          position: {
            start: { line: 48, column: 1, offset: 1554 },
            end: { line: 48, column: 29, offset: 1582 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://nodejs.org/docs/latest/api/modules.html#modules-commonjs-modules',
          children: [
            {
              type: 'text',
              value: 'CommonJS modules',
              position: {
                start: { line: 48, column: 30, offset: 1583 },
                end: { line: 48, column: 46, offset: 1599 }
              }
            }
          ],
          position: {
            start: { line: 48, column: 29, offset: 1582 },
            end: { line: 48, column: 121, offset: 1674 }
          }
        },
        {
          type: 'text',
          value: ':',
          position: {
            start: { line: 48, column: 121, offset: 1674 },
            end: { line: 48, column: 122, offset: 1675 }
          }
        }
      ],
      position: {
        start: { line: 48, column: 1, offset: 1554 },
        end: { line: 48, column: 122, offset: 1675 }
      }
    },
    {
      type: 'code',
      lang: 'javascript',
      meta: null,
      value: '// import rubico core globally\n' +
        "require('rubico/global')\n" +
        '\n' +
        '// import rubico core as rubico\n' +
        "const rubico = require('rubico')\n" +
        '\n' +
        '// import an operator from rubico core\n' +
        "const pipe = require('rubico/pipe')\n" +
        '\n' +
        '// import rubico/x as x\n' +
        "const x = require('rubico/x')\n" +
        '\n' +
        '// import an operator from rubico/x\n' +
        "const defaultsDeep = require('rubico/x/defaultsDeep')\n" +
        '\n' +
        "// import rubico's Transducer module\n" +
        "const Transducer = require('rubico/Transducer')",
      position: {
        start: { line: 49, column: 1, offset: 1676 },
        end: { line: 67, column: 4, offset: 2123 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'import Rubico in the browser:',
          position: {
            start: { line: 69, column: 1, offset: 2125 },
            end: { line: 69, column: 30, offset: 2154 }
          }
        }
      ],
      position: {
        start: { line: 69, column: 1, offset: 2125 },
        end: { line: 69, column: 30, offset: 2154 }
      }
    },
    {
      type: 'code',
      lang: 'html',
      meta: '[htmlmixed]',
      value: '<!-- import rubico core globally -->\n' +
        '<script src="https://cdn.jsdelivr.net/npm/rubico/dist/global.min.js"></script>\n' +
        '\n' +
        '<!-- import rubico core as rubico -->\n' +
        '<script src="https://cdn.jsdelivr.net/npm/rubico/dist/rubico.min.js"></script>\n' +
        '\n' +
        '<!-- import an operator from rubico core -->\n' +
        '<script src="https://cdn.jsdelivr.net/npm/rubico/dist/pipe.min.js"></script>\n' +
        '\n' +
        '<!-- import an operator from rubico/x -->\n' +
        '<script src="https://cdn.jsdelivr.net/npm/rubico/dist/x/defaultsDeep.min.js"></script>\n' +
        '\n' +
        "<!-- import rubico's Transducer module -->\n" +
        '<script src="https://cdn.jsdelivr.net/npm/rubico/dist/Transducer.min.js"></script>',
      position: {
        start: { line: 70, column: 1, offset: 2155 },
        end: { line: 85, column: 4, offset: 2792 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'import Rubico with Node.js ',
          position: {
            start: { line: 87, column: 1, offset: 2794 },
            end: { line: 87, column: 28, offset: 2821 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://nodejs.org/api/esm.html',
          children: [
            {
              type: 'text',
              value: 'ECMAScript modules',
              position: {
                start: { line: 87, column: 29, offset: 2822 },
                end: { line: 87, column: 47, offset: 2840 }
              }
            }
          ],
          position: {
            start: { line: 87, column: 28, offset: 2821 },
            end: { line: 87, column: 81, offset: 2874 }
          }
        },
        {
          type: 'text',
          value: ':',
          position: {
            start: { line: 87, column: 81, offset: 2874 },
            end: { line: 87, column: 82, offset: 2875 }
          }
        }
      ],
      position: {
        start: { line: 87, column: 1, offset: 2794 },
        end: { line: 87, column: 82, offset: 2875 }
      }
    },
    {
      type: 'code',
      lang: 'javascript',
      meta: null,
      value: '// import rubico core globally\n' +
        'import "rubico/global.mjs"\n' +
        '\n' +
        '// import rubico core as rubico\n' +
        'import rubico from "rubico"\n' +
        '\n' +
        '// import an operator from rubico core\n' +
        'import pipe from "rubico/pipe.mjs"\n' +
        '\n' +
        '// import rubico/x as x\n' +
        'import x from "rubico/x/index.mjs"\n' +
        '\n' +
        '// import an operator from rubico/x\n' +
        'import defaultsDeep from "rubico/x/defaultsDeep.mjs"\n' +
        '\n' +
        "// import rubico's Transducer module\n" +
        'import Transducer from "rubico/Transducer.mjs"',
      position: {
        start: { line: 88, column: 1, offset: 2876 },
        end: { line: 106, column: 4, offset: 3322 }
      }
    },
    {
      type: 'heading',
      depth: 2,
      children: [
        {
          type: 'text',
          value: 'Motivation',
          position: {
            start: { line: 108, column: 4, offset: 3327 },
            end: { line: 108, column: 14, offset: 3337 }
          }
        }
      ],
      position: {
        start: { line: 108, column: 1, offset: 3324 },
        end: { line: 108, column: 14, offset: 3337 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'A note from the author:',
          position: {
            start: { line: 110, column: 1, offset: 3339 },
            end: { line: 110, column: 24, offset: 3362 }
          }
        }
      ],
      position: {
        start: { line: 110, column: 1, offset: 3339 },
        end: { line: 110, column: 24, offset: 3362 }
      }
    },
    {
      type: 'blockquote',
      children: [
        {
          type: 'paragraph',
          children: [
            {
              type: 'text',
              value: 'At a certain point in my career, I grew frustrated with the entanglement of my own code. While looking for something better, I found functional programming. I was excited by the idea of functional composition, but disillusioned by the redundancy of effectful types. I started Rubico to capitalize on the prior while rebuking the latter.',
              position: {
                start: { line: 111, column: 3, offset: 3365 },
                end: { line: 111, column: 339, offset: 3701 }
              }
            }
          ],
          position: {
            start: { line: 111, column: 3, offset: 3365 },
            end: { line: 111, column: 339, offset: 3701 }
          }
        }
      ],
      position: {
        start: { line: 111, column: 1, offset: 3363 },
        end: { line: 111, column: 339, offset: 3701 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: '[A]synchronous functional programming is founded on the following principles:',
          position: {
            start: { line: 113, column: 1, offset: 3703 },
            end: { line: 113, column: 78, offset: 3780 }
          }
        }
      ],
      position: {
        start: { line: 113, column: 1, offset: 3703 },
        end: { line: 113, column: 78, offset: 3780 }
      }
    },
    {
      type: 'list',
      ordered: false,
      start: null,
      spread: false,
      children: [
        {
          type: 'listItem',
          spread: false,
          checked: null,
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  value: 'Asynchronous code should be simple.',
                  position: {
                    start: { line: 114, column: 4, offset: 3784 },
                    end: { line: 114, column: 39, offset: 3819 }
                  }
                }
              ],
              position: {
                start: { line: 114, column: 4, offset: 3784 },
                end: { line: 114, column: 39, offset: 3819 }
              }
            }
          ],
          position: {
            start: { line: 114, column: 2, offset: 3782 },
            end: { line: 114, column: 39, offset: 3819 }
          }
        },
        {
          type: 'listItem',
          spread: false,
          checked: null,
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  value: 'Functional style should not care about async.',
                  position: {
                    start: { line: 115, column: 4, offset: 3823 },
                    end: { line: 115, column: 49, offset: 3868 }
                  }
                }
              ],
              position: {
                start: { line: 115, column: 4, offset: 3823 },
                end: { line: 115, column: 49, offset: 3868 }
              }
            }
          ],
          position: {
            start: { line: 115, column: 2, offset: 3821 },
            end: { line: 115, column: 49, offset: 3868 }
          }
        },
        {
          type: 'listItem',
          spread: false,
          checked: null,
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  value: 'Functional transformations should be composable, performant, and simple to express.',
                  position: {
                    start: { line: 116, column: 4, offset: 3872 },
                    end: { line: 116, column: 87, offset: 3955 }
                  }
                }
              ],
              position: {
                start: { line: 116, column: 4, offset: 3872 },
                end: { line: 116, column: 87, offset: 3955 }
              }
            }
          ],
          position: {
            start: { line: 116, column: 2, offset: 3870 },
            end: { line: 116, column: 87, offset: 3955 }
          }
        }
      ],
      position: {
        start: { line: 114, column: 2, offset: 3782 },
        end: { line: 116, column: 87, offset: 3955 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'When you import this library, you obtain the freedom that comes from having those three points fulfilled. The result is something you may enjoy.',
          position: {
            start: { line: 118, column: 1, offset: 3957 },
            end: { line: 118, column: 145, offset: 4101 }
          }
        }
      ],
      position: {
        start: { line: 118, column: 1, offset: 3957 },
        end: { line: 118, column: 145, offset: 4101 }
      }
    },
    {
      type: 'heading',
      depth: 2,
      children: [
        {
          type: 'text',
          value: 'Introduction',
          position: {
            start: { line: 120, column: 4, offset: 4106 },
            end: { line: 120, column: 16, offset: 4118 }
          }
        }
      ],
      position: {
        start: { line: 120, column: 1, offset: 4103 },
        end: { line: 120, column: 16, offset: 4118 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'Rubico is a library for [A]synchronous Functional Programming in JavaScript. The library supports a simple and composable functional style in asynchronous environments.',
          position: {
            start: { line: 122, column: 1, offset: 4120 },
            end: { line: 122, column: 169, offset: 4288 }
          }
        }
      ],
      position: {
        start: { line: 122, column: 1, offset: 4120 },
        end: { line: 122, column: 169, offset: 4288 }
      }
    },
    {
      type: 'code',
      lang: 'javascript',
      meta: null,
      value: 'const {\n' +
        '\n' +
        '  // function composition\n' +
        '  pipe, compose, tap,\n' +
        '\n' +
        '  // conditional operators\n' +
        '  switchCase,\n' +
        '\n' +
        '  // error handling\n' +
        '  tryCatch,\n' +
        '\n' +
        '  // data construction\n' +
        '  all, assign, get, set, pick, omit,\n' +
        '\n' +
        '  // iteration\n' +
        '  forEach,\n' +
        '\n' +
        '  // transformation\n' +
        '  map, filter, reduce, transform, flatMap,\n' +
        '\n' +
        '  // data testing\n' +
        '  some, every,\n' +
        '\n' +
        '  // logical operators\n' +
        '  and, or, not,\n' +
        '\n' +
        '  // comparison operators\n' +
        '  eq, gt, lt, gte, lte,\n' +
        '\n' +
        '  // partial application\n' +
        '  thunkify, always, curry, __,\n' +
        '\n' +
        '} = rubico',
      position: {
        start: { line: 124, column: 1, offset: 4290 },
        end: { line: 158, column: 4, offset: 4785 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'With [A]synchronous Functional Programming, any function may be asynchronous and return a promise, and arguments may be promises as well. If a promise is provided to a Rubico operator in argument position, the Rubico operator will resolve the promise.',
          position: {
            start: { line: 160, column: 1, offset: 4787 },
            end: { line: 160, column: 252, offset: 5038 }
          }
        }
      ],
      position: {
        start: { line: 160, column: 1, offset: 4787 },
        end: { line: 160, column: 252, offset: 5038 }
      }
    },
    {
      type: 'code',
      lang: 'javascript',
      meta: '[playground]',
      value: "const helloPromise = Promise.resolve('hello')\n" +
        '\n' +
        'pipe(\n' +
        "  helloPromise, // helloPromise is resolved for 'hello'\n" +
        '\n' +
        '  async greeting => `${greeting} world`,\n' +
        '  // the Promise returned from the async function is resolved\n' +
        '  // and the resolved value is passed to console.log\n' +
        '\n' +
        '  console.log,\n' +
        ')',
      position: {
        start: { line: 162, column: 1, offset: 5040 },
        end: { line: 174, column: 4, offset: 5354 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'All Rubico operators support both immediate and lazy interfaces. The immediate interface takes all required arguments and executes at once, while the lazy interface takes only the setup arguments and returns a function that only expects the data arguments. This dual interface supports a natural and composable code style.',
          position: {
            start: { line: 176, column: 1, offset: 5356 },
            end: { line: 176, column: 323, offset: 5678 }
          }
        }
      ],
      position: {
        start: { line: 176, column: 1, offset: 5356 },
        end: { line: 176, column: 323, offset: 5678 }
      }
    },
    {
      type: 'code',
      lang: 'javascript',
      meta: '[playground]',
      value: 'const myObj = { a: 1, b: 2, c: 3 }\n' +
        '\n' +
        '// the first map call is immediate\n' +
        'const myDuplicatedSquaredObject = map(myObj, pipe(\n' +
        '  number => [number, number],\n' +
        '\n' +
        '  // the second map call is lazy\n' +
        '  map(number => number ** 2),\n' +
        '))\n' +
        '\n' +
        'console.log(myDuplicatedSquaredObject)',
      position: {
        start: { line: 178, column: 1, offset: 5680 },
        end: { line: 190, column: 4, offset: 5969 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'The Rubico operators are versatile and act on a wide range of vanilla JavaScript types to create declarative, extensible, and async-enabled function compositions. The same operator ',
          position: {
            start: { line: 192, column: 1, offset: 5971 },
            end: { line: 192, column: 182, offset: 6152 }
          }
        },
        {
          type: 'inlineCode',
          value: 'map',
          position: {
            start: { line: 192, column: 182, offset: 6152 },
            end: { line: 192, column: 187, offset: 6157 }
          }
        },
        {
          type: 'text',
          value: ' can act on an array and also a ',
          position: {
            start: { line: 192, column: 187, offset: 6157 },
            end: { line: 192, column: 219, offset: 6189 }
          }
        },
        {
          type: 'inlineCode',
          value: 'Map',
          position: {
            start: { line: 192, column: 219, offset: 6189 },
            end: { line: 192, column: 224, offset: 6194 }
          }
        },
        {
          type: 'text',
          value: ' data structure.',
          position: {
            start: { line: 192, column: 224, offset: 6194 },
            end: { line: 192, column: 240, offset: 6210 }
          }
        }
      ],
      position: {
        start: { line: 192, column: 1, offset: 5971 },
        end: { line: 192, column: 240, offset: 6210 }
      }
    },
    {
      type: 'code',
      lang: 'javascript',
      meta: '[playground]',
      value: 'const { pipe, tap, map, filter } = rubico\n' +
        '\n' +
        'const toTodosUrl = id => `https://jsonplaceholder.typicode.com/todos/${id}`\n' +
        '\n' +
        'const todoIDs = [1, 2, 3, 4, 5]\n' +
        '\n' +
        'pipe(todoIDs, [\n' +
        '\n' +
        '  // fetch todos per id of todoIDs\n' +
        '  map(pipe(\n' +
        '    toTodosUrl,\n' +
        '    fetch,\n' +
        '    response => response.json(),\n' +
        '\n' +
        '    tap(console.log),\n' +
        '  )),\n' +
        '\n' +
        '  // group the todos by id in a new Map\n' +
        '  function createTodosMap(todos) {\n' +
        '    const todosMap = new Map()\n' +
        '    for (const todo of todos) {\n' +
        '      const { userId: id } = todo\n' +
        '      if (todosMap.has(id)) {\n' +
        '        todosMap.get(id).push(todo)\n' +
        '      } else {\n' +
        '        todosMap.set(id, [todo])\n' +
        '      }\n' +
        '    }\n' +
        '    return todosMap\n' +
        '  },\n' +
        '\n' +
        '  // filter for completed todos\n' +
        '  // map iterates through each value (array of todos) of the todosMap\n' +
        '  // filter iterates through each todo of the arrays of todos\n' +
        '  map(filter(function didComplete(todo) {\n' +
        '    return todo.completed\n' +
        '  })),\n' +
        '\n' +
        '  tap(console.log),\n' +
        '])',
      position: {
        start: { line: 194, column: 1, offset: 6212 },
        end: { line: 235, column: 4, offset: 7138 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'Rubico offers transducers via the ',
          position: {
            start: { line: 237, column: 1, offset: 7140 },
            end: { line: 237, column: 35, offset: 7174 }
          }
        },
        {
          type: 'inlineCode',
          value: 'Transducer',
          position: {
            start: { line: 237, column: 35, offset: 7174 },
            end: { line: 237, column: 47, offset: 7186 }
          }
        },
        {
          type: 'text',
          value: " module, which is combined with Rubico's ",
          position: {
            start: { line: 237, column: 47, offset: 7186 },
            end: { line: 237, column: 88, offset: 7227 }
          }
        },
        {
          type: 'inlineCode',
          value: 'transform',
          position: {
            start: { line: 237, column: 88, offset: 7227 },
            end: { line: 237, column: 99, offset: 7238 }
          }
        },
        {
          type: 'text',
          value: ' and ',
          position: {
            start: { line: 237, column: 99, offset: 7238 },
            end: { line: 237, column: 104, offset: 7243 }
          }
        },
        {
          type: 'inlineCode',
          value: 'compose',
          position: {
            start: { line: 237, column: 104, offset: 7243 },
            end: { line: 237, column: 113, offset: 7252 }
          }
        },
        {
          type: 'text',
          value: ' operators. The ',
          position: {
            start: { line: 237, column: 113, offset: 7252 },
            end: { line: 237, column: 129, offset: 7268 }
          }
        },
        {
          type: 'inlineCode',
          value: 'transform',
          position: {
            start: { line: 237, column: 129, offset: 7268 },
            end: { line: 237, column: 140, offset: 7279 }
          }
        },
        {
          type: 'text',
          value: ' operator executes a ',
          position: {
            start: { line: 237, column: 140, offset: 7279 },
            end: { line: 237, column: 161, offset: 7300 }
          }
        },
        {
          type: 'inlineCode',
          value: 'Transducer',
          position: {
            start: { line: 237, column: 161, offset: 7300 },
            end: { line: 237, column: 173, offset: 7312 }
          }
        },
        {
          type: 'text',
          value: ' with a variety of data types, and the ',
          position: {
            start: { line: 237, column: 173, offset: 7312 },
            end: { line: 237, column: 212, offset: 7351 }
          }
        },
        {
          type: 'inlineCode',
          value: 'compose',
          position: {
            start: { line: 237, column: 212, offset: 7351 },
            end: { line: 237, column: 221, offset: 7360 }
          }
        },
        {
          type: 'text',
          value: ' operator chains a left-to-right composition of transducers.',
          position: {
            start: { line: 237, column: 221, offset: 7360 },
            end: { line: 237, column: 281, offset: 7420 }
          }
        }
      ],
      position: {
        start: { line: 237, column: 1, offset: 7140 },
        end: { line: 237, column: 281, offset: 7420 }
      }
    },
    {
      type: 'code',
      lang: 'javascript',
      meta: '[playground]',
      value: 'const isOdd = number => number % 2 == 1\n' +
        '\n' +
        'const asyncSquare = async number => number ** 2\n' +
        '\n' +
        'const generateNumbers = function* () {\n' +
        '  yield 1\n' +
        '  yield 2\n' +
        '  yield 3\n' +
        '  yield 4\n' +
        '  yield 5\n' +
        '}\n' +
        '\n' +
        'pipe(\n' +
        '  generateNumbers(),\n' +
        '  transform(compose(\n' +
        '    Transducer.filter(isOdd),\n' +
        '    Transducer.map(asyncSquare),\n' +
        '  ), []),\n' +
        '  console.log,\n' +
        ')',
      position: {
        start: { line: 239, column: 1, offset: 7422 },
        end: { line: 260, column: 4, offset: 7772 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: "For advanced asynchronous expressions, some of Rubico's operators have property operators that support varied asynchronous behavior, e.g.",
          position: {
            start: { line: 262, column: 1, offset: 7774 },
            end: { line: 262, column: 138, offset: 7911 }
          }
        }
      ],
      position: {
        start: { line: 262, column: 1, offset: 7774 },
        end: { line: 262, column: 138, offset: 7911 }
      }
    },
    {
      type: 'list',
      ordered: false,
      start: null,
      spread: false,
      children: [
        {
          type: 'listItem',
          spread: false,
          checked: null,
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'inlineCode',
                  value: 'map',
                  position: {
                    start: { line: 263, column: 4, offset: 7915 },
                    end: { line: 263, column: 9, offset: 7920 }
                  }
                },
                {
                  type: 'text',
                  value: ' - applies a mapper function concurrently',
                  position: {
                    start: { line: 263, column: 9, offset: 7920 },
                    end: { line: 263, column: 50, offset: 7961 }
                  }
                }
              ],
              position: {
                start: { line: 263, column: 4, offset: 7915 },
                end: { line: 263, column: 50, offset: 7961 }
              }
            }
          ],
          position: {
            start: { line: 263, column: 2, offset: 7913 },
            end: { line: 263, column: 50, offset: 7961 }
          }
        },
        {
          type: 'listItem',
          spread: false,
          checked: null,
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'inlineCode',
                  value: 'map.pool',
                  position: {
                    start: { line: 264, column: 4, offset: 7965 },
                    end: { line: 264, column: 14, offset: 7975 }
                  }
                },
                {
                  type: 'text',
                  value: ' - applies a mapper function concurrently with a concurrency limit',
                  position: {
                    start: { line: 264, column: 14, offset: 7975 },
                    end: { line: 264, column: 80, offset: 8041 }
                  }
                }
              ],
              position: {
                start: { line: 264, column: 4, offset: 7965 },
                end: { line: 264, column: 80, offset: 8041 }
              }
            }
          ],
          position: {
            start: { line: 264, column: 2, offset: 7963 },
            end: { line: 264, column: 80, offset: 8041 }
          }
        },
        {
          type: 'listItem',
          spread: false,
          checked: null,
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'inlineCode',
                  value: 'map.series',
                  position: {
                    start: { line: 265, column: 4, offset: 8045 },
                    end: { line: 265, column: 16, offset: 8057 }
                  }
                },
                {
                  type: 'text',
                  value: ' - applies a mapper function serially',
                  position: {
                    start: { line: 265, column: 16, offset: 8057 },
                    end: { line: 265, column: 53, offset: 8094 }
                  }
                }
              ],
              position: {
                start: { line: 265, column: 4, offset: 8045 },
                end: { line: 265, column: 53, offset: 8094 }
              }
            }
          ],
          position: {
            start: { line: 265, column: 2, offset: 8043 },
            end: { line: 265, column: 53, offset: 8094 }
          }
        }
      ],
      position: {
        start: { line: 263, column: 2, offset: 7913 },
        end: { line: 265, column: 53, offset: 8094 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'For more functions beyond the core operators, please visit ',
          position: {
            start: { line: 267, column: 1, offset: 8096 },
            end: { line: 267, column: 60, offset: 8155 }
          }
        },
        {
          type: 'inlineCode',
          value: 'rubico/x',
          position: {
            start: { line: 267, column: 60, offset: 8155 },
            end: { line: 267, column: 70, offset: 8165 }
          }
        },
        {
          type: 'text',
          value: '. You can find the full documentation at ',
          position: {
            start: { line: 267, column: 70, offset: 8165 },
            end: { line: 267, column: 111, offset: 8206 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://rubico.land/docs',
          children: [
            {
              type: 'text',
              value: 'rubico.land/docs',
              position: {
                start: { line: 267, column: 112, offset: 8207 },
                end: { line: 267, column: 128, offset: 8223 }
              }
            }
          ],
          position: {
            start: { line: 267, column: 111, offset: 8206 },
            end: { line: 267, column: 155, offset: 8250 }
          }
        },
        {
          type: 'text',
          value: '.',
          position: {
            start: { line: 267, column: 155, offset: 8250 },
            end: { line: 267, column: 156, offset: 8251 }
          }
        }
      ],
      position: {
        start: { line: 267, column: 1, offset: 8096 },
        end: { line: 267, column: 156, offset: 8251 }
      }
    },
    {
      type: 'heading',
      depth: 2,
      children: [
        {
          type: 'text',
          value: 'Benchmarks',
          position: {
            start: { line: 269, column: 4, offset: 8256 },
            end: { line: 269, column: 14, offset: 8266 }
          }
        }
      ],
      position: {
        start: { line: 269, column: 1, offset: 8253 },
        end: { line: 269, column: 14, offset: 8266 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'Please find the published benchmark output inside the ',
          position: {
            start: { line: 270, column: 1, offset: 8267 },
            end: { line: 270, column: 55, offset: 8321 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://github.com/a-synchronous/rubico/tree/master/benchmark-output',
          children: [
            {
              type: 'text',
              value: 'benchmark-output',
              position: {
                start: { line: 270, column: 56, offset: 8322 },
                end: { line: 270, column: 72, offset: 8338 }
              }
            }
          ],
          position: {
            start: { line: 270, column: 55, offset: 8321 },
            end: { line: 270, column: 143, offset: 8409 }
          }
        },
        {
          type: 'text',
          value: ' folder. You can run the benchmarks on your own system with the following command:',
          position: {
            start: { line: 270, column: 143, offset: 8409 },
            end: { line: 270, column: 225, offset: 8491 }
          }
        }
      ],
      position: {
        start: { line: 270, column: 1, offset: 8267 },
        end: { line: 270, column: 225, offset: 8491 }
      }
    },
    {
      type: 'code',
      lang: null,
      meta: null,
      value: 'npm run bench',
      position: {
        start: { line: 271, column: 1, offset: 8492 },
        end: { line: 273, column: 4, offset: 8513 }
      }
    },
    {
      type: 'heading',
      depth: 2,
      children: [
        {
          type: 'text',
          value: 'Contributing',
          position: {
            start: { line: 275, column: 4, offset: 8518 },
            end: { line: 275, column: 16, offset: 8530 }
          }
        }
      ],
      position: {
        start: { line: 275, column: 1, offset: 8515 },
        end: { line: 275, column: 16, offset: 8530 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'Your feedback and contributions are welcome. If you have a suggestion, please raise an issue. Prior to that, please search through the issues first in case your suggestion has been made already. If you decide to work on an issue, please create a pull request.',
          position: {
            start: { line: 276, column: 1, offset: 8531 },
            end: { line: 276, column: 260, offset: 8790 }
          }
        }
      ],
      position: {
        start: { line: 276, column: 1, offset: 8531 },
        end: { line: 276, column: 260, offset: 8790 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'Pull requests should provide some basic context and link the relevant issue. Here is an ',
          position: {
            start: { line: 278, column: 1, offset: 8792 },
            end: { line: 278, column: 89, offset: 8880 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://github.com/a-synchronous/rubico/pull/12',
          children: [
            {
              type: 'text',
              value: 'example pull request',
              position: {
                start: { line: 278, column: 90, offset: 8881 },
                end: { line: 278, column: 110, offset: 8901 }
              }
            }
          ],
          position: {
            start: { line: 278, column: 89, offset: 8880 },
            end: { line: 278, column: 160, offset: 8951 }
          }
        },
        {
          type: 'text',
          value: '. If you are interested in contributing, the ',
          position: {
            start: { line: 278, column: 160, offset: 8951 },
            end: { line: 278, column: 205, offset: 8996 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://github.com/a-synchronous/rubico/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22',
          children: [
            {
              type: 'text',
              value: 'help wanted',
              position: {
                start: { line: 278, column: 206, offset: 8997 },
                end: { line: 278, column: 217, offset: 9008 }
              }
            }
          ],
          position: {
            start: { line: 278, column: 205, offset: 8996 },
            end: { line: 278, column: 315, offset: 9106 }
          }
        },
        {
          type: 'text',
          value: ' tag is a good place to start.',
          position: {
            start: { line: 278, column: 315, offset: 9106 },
            end: { line: 278, column: 345, offset: 9136 }
          }
        }
      ],
      position: {
        start: { line: 278, column: 1, offset: 8792 },
        end: { line: 278, column: 345, offset: 9136 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'For more information please see ',
          position: {
            start: { line: 280, column: 1, offset: 9138 },
            end: { line: 280, column: 33, offset: 9170 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://github.com/a-synchronous/rubico/blob/master/CONTRIBUTING.md',
          children: [
            {
              type: 'text',
              value: 'CONTRIBUTING.md',
              position: {
                start: { line: 280, column: 34, offset: 9171 },
                end: { line: 280, column: 49, offset: 9186 }
              }
            }
          ],
          position: {
            start: { line: 280, column: 33, offset: 9170 },
            end: { line: 280, column: 119, offset: 9256 }
          }
        }
      ],
      position: {
        start: { line: 280, column: 1, offset: 9138 },
        end: { line: 280, column: 119, offset: 9256 }
      }
    },
    {
      type: 'heading',
      depth: 2,
      children: [
        {
          type: 'text',
          value: 'License',
          position: {
            start: { line: 282, column: 4, offset: 9261 },
            end: { line: 282, column: 11, offset: 9268 }
          }
        }
      ],
      position: {
        start: { line: 282, column: 1, offset: 9258 },
        end: { line: 282, column: 11, offset: 9268 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'Rubico is distributed under the ',
          position: {
            start: { line: 283, column: 1, offset: 9269 },
            end: { line: 283, column: 33, offset: 9301 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://cloutsworld.com/en-us/legal/license/cfoss',
          children: [
            {
              type: 'text',
              value: 'CFOSS License',
              position: {
                start: { line: 283, column: 34, offset: 9302 },
                end: { line: 283, column: 47, offset: 9315 }
              }
            }
          ],
          position: {
            start: { line: 283, column: 33, offset: 9301 },
            end: { line: 283, column: 99, offset: 9367 }
          }
        },
        {
          type: 'text',
          value: '.',
          position: {
            start: { line: 283, column: 99, offset: 9367 },
            end: { line: 283, column: 100, offset: 9368 }
          }
        }
      ],
      position: {
        start: { line: 283, column: 1, offset: 9269 },
        end: { line: 283, column: 100, offset: 9368 }
      }
    },
    {
      type: 'heading',
      depth: 2,
      children: [
        {
          type: 'text',
          value: 'Support',
          position: {
            start: { line: 285, column: 4, offset: 9373 },
            end: { line: 285, column: 11, offset: 9380 }
          }
        }
      ],
      position: {
        start: { line: 285, column: 1, offset: 9370 },
        end: { line: 285, column: 11, offset: 9380 }
      }
    },
    {
      type: 'list',
      ordered: false,
      start: null,
      spread: false,
      children: [
        {
          type: 'listItem',
          spread: false,
          checked: null,
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  value: 'minimum Node.js version: 16',
                  position: {
                    start: { line: 286, column: 4, offset: 9384 },
                    end: { line: 286, column: 31, offset: 9411 }
                  }
                }
              ],
              position: {
                start: { line: 286, column: 4, offset: 9384 },
                end: { line: 286, column: 31, offset: 9411 }
              }
            }
          ],
          position: {
            start: { line: 286, column: 2, offset: 9382 },
            end: { line: 286, column: 31, offset: 9411 }
          }
        },
        {
          type: 'listItem',
          spread: false,
          checked: null,
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  value: 'minimum Chrome version: 63',
                  position: {
                    start: { line: 287, column: 4, offset: 9415 },
                    end: { line: 287, column: 30, offset: 9441 }
                  }
                }
              ],
              position: {
                start: { line: 287, column: 4, offset: 9415 },
                end: { line: 287, column: 30, offset: 9441 }
              }
            }
          ],
          position: {
            start: { line: 287, column: 2, offset: 9413 },
            end: { line: 287, column: 30, offset: 9441 }
          }
        },
        {
          type: 'listItem',
          spread: false,
          checked: null,
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  value: 'minimum Firefox version: 57',
                  position: {
                    start: { line: 288, column: 4, offset: 9445 },
                    end: { line: 288, column: 31, offset: 9472 }
                  }
                }
              ],
              position: {
                start: { line: 288, column: 4, offset: 9445 },
                end: { line: 288, column: 31, offset: 9472 }
              }
            }
          ],
          position: {
            start: { line: 288, column: 2, offset: 9443 },
            end: { line: 288, column: 31, offset: 9472 }
          }
        },
        {
          type: 'listItem',
          spread: false,
          checked: null,
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  value: 'minimum Edge version: 79',
                  position: {
                    start: { line: 289, column: 4, offset: 9476 },
                    end: { line: 289, column: 28, offset: 9500 }
                  }
                }
              ],
              position: {
                start: { line: 289, column: 4, offset: 9476 },
                end: { line: 289, column: 28, offset: 9500 }
              }
            }
          ],
          position: {
            start: { line: 289, column: 2, offset: 9474 },
            end: { line: 289, column: 28, offset: 9500 }
          }
        },
        {
          type: 'listItem',
          spread: false,
          checked: null,
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  value: 'minimum Safari version: 11.1',
                  position: {
                    start: { line: 290, column: 4, offset: 9504 },
                    end: { line: 290, column: 32, offset: 9532 }
                  }
                }
              ],
              position: {
                start: { line: 290, column: 4, offset: 9504 },
                end: { line: 290, column: 32, offset: 9532 }
              }
            }
          ],
          position: {
            start: { line: 290, column: 2, offset: 9502 },
            end: { line: 290, column: 32, offset: 9532 }
          }
        }
      ],
      position: {
        start: { line: 286, column: 2, offset: 9382 },
        end: { line: 290, column: 32, offset: 9532 }
      }
    },
    {
      type: 'heading',
      depth: 2,
      children: [
        {
          type: 'text',
          value: 'Blog',
          position: {
            start: { line: 292, column: 4, offset: 9537 },
            end: { line: 292, column: 8, offset: 9541 }
          }
        }
      ],
      position: {
        start: { line: 292, column: 1, offset: 9534 },
        end: { line: 292, column: 8, offset: 9541 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'Learn more about Rubico and [A]synchronous Functional Programming at ',
          position: {
            start: { line: 293, column: 1, offset: 9542 },
            end: { line: 293, column: 70, offset: 9611 }
          }
        },
        {
          type: 'link',
          title: null,
          url: 'https://rubico.land/blog',
          children: [
            {
              type: 'text',
              value: 'https://rubico.land/blog',
              position: {
                start: { line: 293, column: 71, offset: 9612 },
                end: { line: 293, column: 95, offset: 9636 }
              }
            }
          ],
          position: {
            start: { line: 293, column: 70, offset: 9611 },
            end: { line: 293, column: 122, offset: 9663 }
          }
        },
        {
          type: 'text',
          value: '.',
          position: {
            start: { line: 293, column: 122, offset: 9663 },
            end: { line: 293, column: 123, offset: 9664 }
          }
        }
      ],
      position: {
        start: { line: 293, column: 1, offset: 9542 },
        end: { line: 293, column: 123, offset: 9664 }
      }
    }
  ],
  position: {
    start: { line: 1, column: 1, offset: 0 },
    end: { line: 294, column: 1, offset: 9665 }
  }
}