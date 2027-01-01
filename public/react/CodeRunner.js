import useRubicoVersion from './useRubicoVersion.js'
import inspect from './inspect.js'

// Share the download, not the module instance. Each data: iframe still runs
// its own copy, without access to the parent page or other examples.
const moduleURLs = new Map()

const fetchModuleURL = async url => {
  const response = await fetch(url)
  const type = response.headers.get('content-type')
  if (!response.ok || !/^(application|text)\/javascript\s*(;|$)/i.test(type)) {
    throw new Error(`Cannot load ${url}`)
  }
  return `data:text/javascript,${encodeURIComponent(await response.text())}`
}

const loadModuleURL = url => {
  if (!moduleURLs.has(url)) {
    const loading = fetchModuleURL(url).catch(() => {
      // Fall back to the original import for this run and retry next time.
      moduleURLs.delete(url)
      return url
    })
    moduleURLs.set(url, loading)
  }
  return moduleURLs.get(url)
}

const rubicoImports = version => version == 'v1' ? {
  rubico: 'https://cdn.jsdelivr.net/npm/rubico@v1/dist/rubico.es.min.js',
} : {
  rubico: 'https://cdn.jsdelivr.net/npm/rubico@v2.24.0/dist/rubico.es.min.js',
  Transducer: 'https://cdn.jsdelivr.net/npm/rubico@v2.24.0/dist/Transducer.es.min.js',
}

const templateCodeSandbox = ({ code, imports }) => `
${
  Object.entries(imports)
    .map(([name, url]) => `import ${name} from ${JSON.stringify(url)}`)
    .join('\n')
}

const {
  pipe, compose,

  tap, forEach,

  switchCase,

  tryCatch,

  all, assign, get, set, pick, omit,

  map, filter, flatMap, reduce, transform,

  and, or, not, some, every,

  eq, gt, lt, gte, lte,

  thunkify, always, curry, __,
} = rubico

// deprecated methods from v1
const { fork } = rubico

const inspect = ${inspect.toString()}

const codeArea = document.createElement('code')
codeArea.style.fontSize = '1.25em'
const panel = document.createElement('pre')
codeArea.appendChild(panel)
document.body.appendChild(panel)

const console = {
  log: (...msgs) => {
    panel.innerHTML += msgs.map(inspect).join(' ')
    panel.innerHTML += '\\n'
  },
}
console.error = console.log

;(async function () {
  try {
    ${code}
  } catch (e) {
    console.log(e)
  }
})()
`.trim()

// { code: string, imports: Object<string> } => html_string_with_code string
const generateHTMLScript = ({ code, imports }) => {
  const script = document.createElement('script')
  script.type = 'module'
  script.innerHTML = templateCodeSandbox({ code, imports })
  return script
}

// HTMLElement => HTMLDocument
const renderIntoNewHTMLDoc = el => {
  const html = document.createElement('html')
  const body = document.createElement('body')
  body.appendChild(el)
  html.appendChild(body)
  return html
}

// HTMLElement => html_string
const htmlToString = el => {
  const div = document.createElement('div')
  div.appendChild(el)
  return div.innerHTML
}

// { code: string, imports: Object<string> } => iframeSrc
const transformCodeToIFrameSrc = pipe([
  generateHTMLScript,
  renderIntoNewHTMLDoc,
  htmlToString,
  encodeURIComponent,
  encodedHtmlString => `data:text/html;charset=utf-8,${encodedHtmlString}`,
])

const codeMirrors = new Map()

// { code } -> codeRunner React.Element
const CodeRunner = ReactElement(({
  code,
  imports: propsImports,
  theme = 'rubico',
  lineWrapping = false,
  lineNumbers = true,
}) => {
  const codeAreaRef = useRef(null)
  const runId = useRef(0)
  const [output, setOutput] = useState(null)
  const [rubicoVersion] = useRubicoVersion()

  useEffect(() => {
    if (!codeMirrors.has(codeAreaRef)) return
    codeMirrors.get(codeAreaRef).getDoc().setValue(code)
  }, [code])

  useEffect(() => {
    const cm = CodeMirror(codeAreaRef.current, {
      value: code,
      mode: 'javascript',
      lineWrapping,
      lineNumbers,
      theme,
    })
    codeMirrors.set(codeAreaRef, cm)
    return () => {
      codeMirrors.delete(codeAreaRef)
    }
  }, [])

  // Markdown creates a new imports object on every render. Invalidate a
  // pending run only when the example, its imports or the version changes.
  useEffect(() => {
    setOutput(null)
    return () => { runId.current++ }
  }, [code, rubicoVersion, JSON.stringify(propsImports)])

  const run = async () => {
    const id = ++runId.current
    const source = codeMirrors.get(codeAreaRef).getValue()
    const modules = await map(rubicoImports(rubicoVersion), loadModuleURL)
    if (id != runId.current) return
    const src = transformCodeToIFrameSrc({
      code: source,
      imports: { ...propsImports, ...modules },
    })
    setOutput({ id, src })
  }

  return Div({ class: 'code-runner' }, [
    Div({ ref: codeAreaRef }),
    Div({ style: { height: '.5em' } }),
    Div({
      style: {
        display: 'grid',
        gridTemplateColumns: '36px 26px 1fr',
      },
    }, [
      Button({
        style: {
          textAlign: 'center',
          borderRadius: '2px',
          width: '36px',
          padding: '0',
          cursor: 'pointer',
          height: '2em',
          outline: 'none',
          boxShadow: '1px 1px grey',
        },
        onClick: run,
      }, ['run']),
      Span({
        style: {
          visibility: output ? 'visible' : 'hidden',
          color: '#3f72fc',
          fontSize: '.80em',
          fontWeight: '625',
          position: 'relative',
          right: '-0.75em',
          bottom: '-0.65em',
        },
      }, [' >']),
      Iframe({
        key: output == null ? 0 : output.id,
        style: {
          visibility: output ? 'visible' : 'hidden',
          height: '6em',
          position: 'relative',
          bottom: '-0.05em',
          width: '99%',
        },
        src: output == null ? null : output.src,
      }),
    ]),
  ])
})

export default CodeRunner
