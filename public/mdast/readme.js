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
      value: 'npm i bun',
      position: {
        start: { line: 44, column: 1, offset: 1528 },
        end: { line: 46, column: 4, offset: 1549 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'require Rubico with Node.js ',
          position: {
            start: { line: 48, column: 1, offset: 1551 },
            end: { line: 48, column: 29, offset: 1579 }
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
                start: { line: 48, column: 30, offset: 1580 },
                end: { line: 48, column: 46, offset: 1596 }
              }
            }
          ],
          position: {
            start: { line: 48, column: 29, offset: 1579 },
            end: { line: 48, column: 121, offset: 1671 }
          }
        },
        {
          type: 'text',
          value: ':',
          position: {
            start: { line: 48, column: 121, offset: 1671 },
            end: { line: 48, column: 122, offset: 1672 }
          }
        }
      ],
      position: {
        start: { line: 48, column: 1, offset: 1551 },
        end: { line: 48, column: 122, offset: 1672 }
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
        start: { line: 49, column: 1, offset: 1673 },
        end: { line: 67, column: 4, offset: 2120 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'import Rubico in the browser:',
          position: {
            start: { line: 69, column: 1, offset: 2122 },
            end: { line: 69, column: 30, offset: 2151 }
          }
        }
      ],
      position: {
        start: { line: 69, column: 1, offset: 2122 },
        end: { line: 69, column: 30, offset: 2151 }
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
        start: { line: 70, column: 1, offset: 2152 },
        end: { line: 85, column: 4, offset: 2789 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'import Rubico with Node.js ',
          position: {
            start: { line: 87, column: 1, offset: 2791 },
            end: { line: 87, column: 28, offset: 2818 }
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
                start: { line: 87, column: 29, offset: 2819 },
                end: { line: 87, column: 47, offset: 2837 }
              }
            }
          ],
          position: {
            start: { line: 87, column: 28, offset: 2818 },
            end: { line: 87, column: 81, offset: 2871 }
          }
        },
        {
          type: 'text',
          value: ':',
          position: {
            start: { line: 87, column: 81, offset: 2871 },
            end: { line: 87, column: 82, offset: 2872 }
          }
        }
      ],
      position: {
        start: { line: 87, column: 1, offset: 2791 },
        end: { line: 87, column: 82, offset: 2872 }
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
        start: { line: 88, column: 1, offset: 2873 },
        end: { line: 106, column: 4, offset: 3319 }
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
            start: { line: 108, column: 4, offset: 3324 },
            end: { line: 108, column: 14, offset: 3334 }
          }
        }
      ],
      position: {
        start: { line: 108, column: 1, offset: 3321 },
        end: { line: 108, column: 14, offset: 3334 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'A note from the author:',
          position: {
            start: { line: 110, column: 1, offset: 3336 },
            end: { line: 110, column: 24, offset: 3359 }
          }
        }
      ],
      position: {
        start: { line: 110, column: 1, offset: 3336 },
        end: { line: 110, column: 24, offset: 3359 }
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
                start: { line: 111, column: 3, offset: 3362 },
                end: { line: 111, column: 339, offset: 3698 }
              }
            }
          ],
          position: {
            start: { line: 111, column: 3, offset: 3362 },
            end: { line: 111, column: 339, offset: 3698 }
          }
        }
      ],
      position: {
        start: { line: 111, column: 1, offset: 3360 },
        end: { line: 111, column: 339, offset: 3698 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: '[A]synchronous functional programming is founded on the following principles:',
          position: {
            start: { line: 113, column: 1, offset: 3700 },
            end: { line: 113, column: 78, offset: 3777 }
          }
        }
      ],
      position: {
        start: { line: 113, column: 1, offset: 3700 },
        end: { line: 113, column: 78, offset: 3777 }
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
                    start: { line: 114, column: 4, offset: 3781 },
                    end: { line: 114, column: 39, offset: 3816 }
                  }
                }
              ],
              position: {
                start: { line: 114, column: 4, offset: 3781 },
                end: { line: 114, column: 39, offset: 3816 }
              }
            }
          ],
          position: {
            start: { line: 114, column: 2, offset: 3779 },
            end: { line: 114, column: 39, offset: 3816 }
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
                    start: { line: 115, column: 4, offset: 3820 },
                    end: { line: 115, column: 49, offset: 3865 }
                  }
                }
              ],
              position: {
                start: { line: 115, column: 4, offset: 3820 },
                end: { line: 115, column: 49, offset: 3865 }
              }
            }
          ],
          position: {
            start: { line: 115, column: 2, offset: 3818 },
            end: { line: 115, column: 49, offset: 3865 }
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
                    start: { line: 116, column: 4, offset: 3869 },
                    end: { line: 116, column: 87, offset: 3952 }
                  }
                }
              ],
              position: {
                start: { line: 116, column: 4, offset: 3869 },
                end: { line: 116, column: 87, offset: 3952 }
              }
            }
          ],
          position: {
            start: { line: 116, column: 2, offset: 3867 },
            end: { line: 116, column: 87, offset: 3952 }
          }
        }
      ],
      position: {
        start: { line: 114, column: 2, offset: 3779 },
        end: { line: 116, column: 87, offset: 3952 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'When you import this library, you obtain the freedom that comes from having those three points fulfilled. The result is something you may enjoy.',
          position: {
            start: { line: 118, column: 1, offset: 3954 },
            end: { line: 118, column: 145, offset: 4098 }
          }
        }
      ],
      position: {
        start: { line: 118, column: 1, offset: 3954 },
        end: { line: 118, column: 145, offset: 4098 }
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
            start: { line: 120, column: 4, offset: 4103 },
            end: { line: 120, column: 16, offset: 4115 }
          }
        }
      ],
      position: {
        start: { line: 120, column: 1, offset: 4100 },
        end: { line: 120, column: 16, offset: 4115 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'Rubico is a library for [A]synchronous Functional Programming in JavaScript. The library supports a simple and composable functional style in asynchronous environments.',
          position: {
            start: { line: 122, column: 1, offset: 4117 },
            end: { line: 122, column: 169, offset: 4285 }
          }
        }
      ],
      position: {
        start: { line: 122, column: 1, offset: 4117 },
        end: { line: 122, column: 169, offset: 4285 }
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
        start: { line: 124, column: 1, offset: 4287 },
        end: { line: 158, column: 4, offset: 4782 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'With [A]synchronous Functional Programming, any function may be asynchronous and return a promise, and arguments may be promises as well. If a promise is provided to a Rubico operator in argument position, the Rubico operator will resolve the promise.',
          position: {
            start: { line: 160, column: 1, offset: 4784 },
            end: { line: 160, column: 252, offset: 5035 }
          }
        }
      ],
      position: {
        start: { line: 160, column: 1, offset: 4784 },
        end: { line: 160, column: 252, offset: 5035 }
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
        start: { line: 162, column: 1, offset: 5037 },
        end: { line: 174, column: 4, offset: 5351 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'All Rubico operators support both immediate and lazy interfaces. The immediate interface takes all required arguments and executes at once, while the lazy interface takes only the setup arguments and returns a function that only expects the data arguments. This dual interface supports a natural and composable code style.',
          position: {
            start: { line: 176, column: 1, offset: 5353 },
            end: { line: 176, column: 323, offset: 5675 }
          }
        }
      ],
      position: {
        start: { line: 176, column: 1, offset: 5353 },
        end: { line: 176, column: 323, offset: 5675 }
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
        start: { line: 178, column: 1, offset: 5677 },
        end: { line: 190, column: 4, offset: 5966 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'The Rubico operators are versatile and act on a wide range of vanilla JavaScript types to create declarative, extensible, and async-enabled function compositions. The same operator ',
          position: {
            start: { line: 192, column: 1, offset: 5968 },
            end: { line: 192, column: 182, offset: 6149 }
          }
        },
        {
          type: 'inlineCode',
          value: 'map',
          position: {
            start: { line: 192, column: 182, offset: 6149 },
            end: { line: 192, column: 187, offset: 6154 }
          }
        },
        {
          type: 'text',
          value: ' can act on an array and also a ',
          position: {
            start: { line: 192, column: 187, offset: 6154 },
            end: { line: 192, column: 219, offset: 6186 }
          }
        },
        {
          type: 'inlineCode',
          value: 'Map',
          position: {
            start: { line: 192, column: 219, offset: 6186 },
            end: { line: 192, column: 224, offset: 6191 }
          }
        },
        {
          type: 'text',
          value: ' data structure.',
          position: {
            start: { line: 192, column: 224, offset: 6191 },
            end: { line: 192, column: 240, offset: 6207 }
          }
        }
      ],
      position: {
        start: { line: 192, column: 1, offset: 5968 },
        end: { line: 192, column: 240, offset: 6207 }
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
        start: { line: 194, column: 1, offset: 6209 },
        end: { line: 235, column: 4, offset: 7135 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'Rubico offers transducers via the ',
          position: {
            start: { line: 237, column: 1, offset: 7137 },
            end: { line: 237, column: 35, offset: 7171 }
          }
        },
        {
          type: 'inlineCode',
          value: 'Transducer',
          position: {
            start: { line: 237, column: 35, offset: 7171 },
            end: { line: 237, column: 47, offset: 7183 }
          }
        },
        {
          type: 'text',
          value: " module, which is combined with Rubico's ",
          position: {
            start: { line: 237, column: 47, offset: 7183 },
            end: { line: 237, column: 88, offset: 7224 }
          }
        },
        {
          type: 'inlineCode',
          value: 'transform',
          position: {
            start: { line: 237, column: 88, offset: 7224 },
            end: { line: 237, column: 99, offset: 7235 }
          }
        },
        {
          type: 'text',
          value: ' and ',
          position: {
            start: { line: 237, column: 99, offset: 7235 },
            end: { line: 237, column: 104, offset: 7240 }
          }
        },
        {
          type: 'inlineCode',
          value: 'compose',
          position: {
            start: { line: 237, column: 104, offset: 7240 },
            end: { line: 237, column: 113, offset: 7249 }
          }
        },
        {
          type: 'text',
          value: ' operators. The ',
          position: {
            start: { line: 237, column: 113, offset: 7249 },
            end: { line: 237, column: 129, offset: 7265 }
          }
        },
        {
          type: 'inlineCode',
          value: 'transform',
          position: {
            start: { line: 237, column: 129, offset: 7265 },
            end: { line: 237, column: 140, offset: 7276 }
          }
        },
        {
          type: 'text',
          value: ' operator executes a ',
          position: {
            start: { line: 237, column: 140, offset: 7276 },
            end: { line: 237, column: 161, offset: 7297 }
          }
        },
        {
          type: 'inlineCode',
          value: 'Transducer',
          position: {
            start: { line: 237, column: 161, offset: 7297 },
            end: { line: 237, column: 173, offset: 7309 }
          }
        },
        {
          type: 'text',
          value: ' with a variety of data types, and the ',
          position: {
            start: { line: 237, column: 173, offset: 7309 },
            end: { line: 237, column: 212, offset: 7348 }
          }
        },
        {
          type: 'inlineCode',
          value: 'compose',
          position: {
            start: { line: 237, column: 212, offset: 7348 },
            end: { line: 237, column: 221, offset: 7357 }
          }
        },
        {
          type: 'text',
          value: ' operator chains a left-to-right composition of transducers.',
          position: {
            start: { line: 237, column: 221, offset: 7357 },
            end: { line: 237, column: 281, offset: 7417 }
          }
        }
      ],
      position: {
        start: { line: 237, column: 1, offset: 7137 },
        end: { line: 237, column: 281, offset: 7417 }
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
        start: { line: 239, column: 1, offset: 7419 },
        end: { line: 260, column: 4, offset: 7769 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: "For advanced asynchronous expressions, some of Rubico's operators have property operators that support varied asynchronous behavior, e.g.",
          position: {
            start: { line: 262, column: 1, offset: 7771 },
            end: { line: 262, column: 138, offset: 7908 }
          }
        }
      ],
      position: {
        start: { line: 262, column: 1, offset: 7771 },
        end: { line: 262, column: 138, offset: 7908 }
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
                    start: { line: 263, column: 4, offset: 7912 },
                    end: { line: 263, column: 9, offset: 7917 }
                  }
                },
                {
                  type: 'text',
                  value: ' - applies a mapper function concurrently',
                  position: {
                    start: { line: 263, column: 9, offset: 7917 },
                    end: { line: 263, column: 50, offset: 7958 }
                  }
                }
              ],
              position: {
                start: { line: 263, column: 4, offset: 7912 },
                end: { line: 263, column: 50, offset: 7958 }
              }
            }
          ],
          position: {
            start: { line: 263, column: 2, offset: 7910 },
            end: { line: 263, column: 50, offset: 7958 }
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
                    start: { line: 264, column: 4, offset: 7962 },
                    end: { line: 264, column: 14, offset: 7972 }
                  }
                },
                {
                  type: 'text',
                  value: ' - applies a mapper function concurrently with a concurrency limit',
                  position: {
                    start: { line: 264, column: 14, offset: 7972 },
                    end: { line: 264, column: 80, offset: 8038 }
                  }
                }
              ],
              position: {
                start: { line: 264, column: 4, offset: 7962 },
                end: { line: 264, column: 80, offset: 8038 }
              }
            }
          ],
          position: {
            start: { line: 264, column: 2, offset: 7960 },
            end: { line: 264, column: 80, offset: 8038 }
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
                    start: { line: 265, column: 4, offset: 8042 },
                    end: { line: 265, column: 16, offset: 8054 }
                  }
                },
                {
                  type: 'text',
                  value: ' - applies a mapper function serially',
                  position: {
                    start: { line: 265, column: 16, offset: 8054 },
                    end: { line: 265, column: 53, offset: 8091 }
                  }
                }
              ],
              position: {
                start: { line: 265, column: 4, offset: 8042 },
                end: { line: 265, column: 53, offset: 8091 }
              }
            }
          ],
          position: {
            start: { line: 265, column: 2, offset: 8040 },
            end: { line: 265, column: 53, offset: 8091 }
          }
        }
      ],
      position: {
        start: { line: 263, column: 2, offset: 7910 },
        end: { line: 265, column: 53, offset: 8091 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'For more functions beyond the core operators, please visit ',
          position: {
            start: { line: 267, column: 1, offset: 8093 },
            end: { line: 267, column: 60, offset: 8152 }
          }
        },
        {
          type: 'inlineCode',
          value: 'rubico/x',
          position: {
            start: { line: 267, column: 60, offset: 8152 },
            end: { line: 267, column: 70, offset: 8162 }
          }
        },
        {
          type: 'text',
          value: '. You can find the full documentation at ',
          position: {
            start: { line: 267, column: 70, offset: 8162 },
            end: { line: 267, column: 111, offset: 8203 }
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
                start: { line: 267, column: 112, offset: 8204 },
                end: { line: 267, column: 128, offset: 8220 }
              }
            }
          ],
          position: {
            start: { line: 267, column: 111, offset: 8203 },
            end: { line: 267, column: 155, offset: 8247 }
          }
        },
        {
          type: 'text',
          value: '.',
          position: {
            start: { line: 267, column: 155, offset: 8247 },
            end: { line: 267, column: 156, offset: 8248 }
          }
        }
      ],
      position: {
        start: { line: 267, column: 1, offset: 8093 },
        end: { line: 267, column: 156, offset: 8248 }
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
            start: { line: 269, column: 4, offset: 8253 },
            end: { line: 269, column: 14, offset: 8263 }
          }
        }
      ],
      position: {
        start: { line: 269, column: 1, offset: 8250 },
        end: { line: 269, column: 14, offset: 8263 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'Please find the published benchmark output inside the ',
          position: {
            start: { line: 270, column: 1, offset: 8264 },
            end: { line: 270, column: 55, offset: 8318 }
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
                start: { line: 270, column: 56, offset: 8319 },
                end: { line: 270, column: 72, offset: 8335 }
              }
            }
          ],
          position: {
            start: { line: 270, column: 55, offset: 8318 },
            end: { line: 270, column: 143, offset: 8406 }
          }
        },
        {
          type: 'text',
          value: ' folder. You can run the benchmarks on your own system with the following command:',
          position: {
            start: { line: 270, column: 143, offset: 8406 },
            end: { line: 270, column: 225, offset: 8488 }
          }
        }
      ],
      position: {
        start: { line: 270, column: 1, offset: 8264 },
        end: { line: 270, column: 225, offset: 8488 }
      }
    },
    {
      type: 'code',
      lang: null,
      meta: null,
      value: 'npm run bench',
      position: {
        start: { line: 271, column: 1, offset: 8489 },
        end: { line: 273, column: 4, offset: 8510 }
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
            start: { line: 275, column: 4, offset: 8515 },
            end: { line: 275, column: 16, offset: 8527 }
          }
        }
      ],
      position: {
        start: { line: 275, column: 1, offset: 8512 },
        end: { line: 275, column: 16, offset: 8527 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'Your feedback and contributions are welcome. If you have a suggestion, please raise an issue. Prior to that, please search through the issues first in case your suggestion has been made already. If you decide to work on an issue, please create a pull request.',
          position: {
            start: { line: 276, column: 1, offset: 8528 },
            end: { line: 276, column: 260, offset: 8787 }
          }
        }
      ],
      position: {
        start: { line: 276, column: 1, offset: 8528 },
        end: { line: 276, column: 260, offset: 8787 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'Pull requests should provide some basic context and link the relevant issue. Here is an ',
          position: {
            start: { line: 278, column: 1, offset: 8789 },
            end: { line: 278, column: 89, offset: 8877 }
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
                start: { line: 278, column: 90, offset: 8878 },
                end: { line: 278, column: 110, offset: 8898 }
              }
            }
          ],
          position: {
            start: { line: 278, column: 89, offset: 8877 },
            end: { line: 278, column: 160, offset: 8948 }
          }
        },
        {
          type: 'text',
          value: '. If you are interested in contributing, the ',
          position: {
            start: { line: 278, column: 160, offset: 8948 },
            end: { line: 278, column: 205, offset: 8993 }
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
                start: { line: 278, column: 206, offset: 8994 },
                end: { line: 278, column: 217, offset: 9005 }
              }
            }
          ],
          position: {
            start: { line: 278, column: 205, offset: 8993 },
            end: { line: 278, column: 315, offset: 9103 }
          }
        },
        {
          type: 'text',
          value: ' tag is a good place to start.',
          position: {
            start: { line: 278, column: 315, offset: 9103 },
            end: { line: 278, column: 345, offset: 9133 }
          }
        }
      ],
      position: {
        start: { line: 278, column: 1, offset: 8789 },
        end: { line: 278, column: 345, offset: 9133 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'For more information please see ',
          position: {
            start: { line: 280, column: 1, offset: 9135 },
            end: { line: 280, column: 33, offset: 9167 }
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
                start: { line: 280, column: 34, offset: 9168 },
                end: { line: 280, column: 49, offset: 9183 }
              }
            }
          ],
          position: {
            start: { line: 280, column: 33, offset: 9167 },
            end: { line: 280, column: 119, offset: 9253 }
          }
        }
      ],
      position: {
        start: { line: 280, column: 1, offset: 9135 },
        end: { line: 280, column: 119, offset: 9253 }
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
            start: { line: 282, column: 4, offset: 9258 },
            end: { line: 282, column: 11, offset: 9265 }
          }
        }
      ],
      position: {
        start: { line: 282, column: 1, offset: 9255 },
        end: { line: 282, column: 11, offset: 9265 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'Rubico is distributed under the ',
          position: {
            start: { line: 283, column: 1, offset: 9266 },
            end: { line: 283, column: 33, offset: 9298 }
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
                start: { line: 283, column: 34, offset: 9299 },
                end: { line: 283, column: 47, offset: 9312 }
              }
            }
          ],
          position: {
            start: { line: 283, column: 33, offset: 9298 },
            end: { line: 283, column: 99, offset: 9364 }
          }
        },
        {
          type: 'text',
          value: '.',
          position: {
            start: { line: 283, column: 99, offset: 9364 },
            end: { line: 283, column: 100, offset: 9365 }
          }
        }
      ],
      position: {
        start: { line: 283, column: 1, offset: 9266 },
        end: { line: 283, column: 100, offset: 9365 }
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
            start: { line: 285, column: 4, offset: 9370 },
            end: { line: 285, column: 11, offset: 9377 }
          }
        }
      ],
      position: {
        start: { line: 285, column: 1, offset: 9367 },
        end: { line: 285, column: 11, offset: 9377 }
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
                    start: { line: 286, column: 4, offset: 9381 },
                    end: { line: 286, column: 31, offset: 9408 }
                  }
                }
              ],
              position: {
                start: { line: 286, column: 4, offset: 9381 },
                end: { line: 286, column: 31, offset: 9408 }
              }
            }
          ],
          position: {
            start: { line: 286, column: 2, offset: 9379 },
            end: { line: 286, column: 31, offset: 9408 }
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
                    start: { line: 287, column: 4, offset: 9412 },
                    end: { line: 287, column: 30, offset: 9438 }
                  }
                }
              ],
              position: {
                start: { line: 287, column: 4, offset: 9412 },
                end: { line: 287, column: 30, offset: 9438 }
              }
            }
          ],
          position: {
            start: { line: 287, column: 2, offset: 9410 },
            end: { line: 287, column: 30, offset: 9438 }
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
                    start: { line: 288, column: 4, offset: 9442 },
                    end: { line: 288, column: 31, offset: 9469 }
                  }
                }
              ],
              position: {
                start: { line: 288, column: 4, offset: 9442 },
                end: { line: 288, column: 31, offset: 9469 }
              }
            }
          ],
          position: {
            start: { line: 288, column: 2, offset: 9440 },
            end: { line: 288, column: 31, offset: 9469 }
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
                    start: { line: 289, column: 4, offset: 9473 },
                    end: { line: 289, column: 28, offset: 9497 }
                  }
                }
              ],
              position: {
                start: { line: 289, column: 4, offset: 9473 },
                end: { line: 289, column: 28, offset: 9497 }
              }
            }
          ],
          position: {
            start: { line: 289, column: 2, offset: 9471 },
            end: { line: 289, column: 28, offset: 9497 }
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
                    start: { line: 290, column: 4, offset: 9501 },
                    end: { line: 290, column: 32, offset: 9529 }
                  }
                }
              ],
              position: {
                start: { line: 290, column: 4, offset: 9501 },
                end: { line: 290, column: 32, offset: 9529 }
              }
            }
          ],
          position: {
            start: { line: 290, column: 2, offset: 9499 },
            end: { line: 290, column: 32, offset: 9529 }
          }
        }
      ],
      position: {
        start: { line: 286, column: 2, offset: 9379 },
        end: { line: 290, column: 32, offset: 9529 }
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
            start: { line: 292, column: 4, offset: 9534 },
            end: { line: 292, column: 8, offset: 9538 }
          }
        }
      ],
      position: {
        start: { line: 292, column: 1, offset: 9531 },
        end: { line: 292, column: 8, offset: 9538 }
      }
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          value: 'Learn more about Rubico and [A]synchronous Functional Programming at ',
          position: {
            start: { line: 293, column: 1, offset: 9539 },
            end: { line: 293, column: 70, offset: 9608 }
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
                start: { line: 293, column: 71, offset: 9609 },
                end: { line: 293, column: 95, offset: 9633 }
              }
            }
          ],
          position: {
            start: { line: 293, column: 70, offset: 9608 },
            end: { line: 293, column: 122, offset: 9660 }
          }
        },
        {
          type: 'text',
          value: '.',
          position: {
            start: { line: 293, column: 122, offset: 9660 },
            end: { line: 293, column: 123, offset: 9661 }
          }
        }
      ],
      position: {
        start: { line: 293, column: 1, offset: 9539 },
        end: { line: 293, column: 123, offset: 9661 }
      }
    }
  ],
  position: {
    start: { line: 1, column: 1, offset: 0 },
    end: { line: 294, column: 1, offset: 9662 }
  }
}