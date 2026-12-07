import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AX_PATTERNS, SKILLS } from '../../data/profile';
import { PROJECT_SUMMARIES } from '../../data/projects';

const sequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

interface TerminalLine {
  kind: string;
  text: string;
}

export function Terminal() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const body = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  function print(kind: string, text: string) {
    setLines((previous) => [...previous, { kind, text }]);
  }

  useEffect(() => {
    console.log('%c김해찬 포트폴리오 v2', 'font-size:20px;font-weight:800;color:#0066FF;letter-spacing:-0.03em;');
    console.log('%c개발자시군요 👋  AI 생산성 · AX & 백엔드 아키텍처를 탐구합니다.', 'font-size:13px;color:#4E5968;');
    console.log('%c백틱(`) 키를 누르면 터미널 이스터에그를 열 수 있습니다.', 'font-size:12px;color:#8B95A1;');
    console.log('%c→ gibbm1127@naver.com  |  github.com/k-haechan', 'font-size:13px;font-weight:600;color:#0066FF;');
  }, []);

  useEffect(() => {
    if (open) return;
    let index = 0;

    function openTerminal() {
      setLines([]);
      print('dim', '╔════════════════════════════════════════════╗');
      print('dim', '║   haechan@portfolio  —  v2.0.0 (AX)       ║');
      print('dim', '╚════════════════════════════════════════════╝');
      print('', '');
      print('ok', '  환영합니다! 백엔드 개발자 김해찬의 터미널입니다.');
      print('', '  도움말: help  |  프로젝트 열기: open hakku  |  닫기: esc');
      print('', '');
      setOpen(true);
    }

    function handleKey(event: KeyboardEvent) {
      if (document.activeElement instanceof HTMLInputElement) return;
      index = event.key === sequence[index] ? index + 1 : event.key === sequence[0] ? 1 : 0;
      if (event.key === '`' || index === sequence.length) openTerminal();
    }

    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    input.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    };
  }, [open]);

  useLayoutEffect(() => {
    if (body.current) body.current.scrollTop = body.current.scrollHeight;
  }, [lines]);

  const commands: Partial<Record<string, () => void>> = {
    help() {
      print('', '');
      [
        ['whoami',         '개발자 소개 & 현재 관심사(AX)'],
        ['ls',             '섹션 목록'],
        ['cat <file>',     '내용 출력 (about|ax|skills|projects|contact)'],
        ['projects',       '프로젝트 목록'],
        ['open <id>',      '프로젝트 상세 페이지 이동 (hakku|ssafy|sns|cotree)'],
        ['skills',         '기술 스택 (AI 활용 최상단)'],
        ['cd <section>',   '섹션 이동 (about|skills|projects|career|contact)'],
        ['clear',          '화면 지우기'],
        ['exit',           '터미널 닫기'],
      ].forEach(([c, d]) => print('', `  ${c.padEnd(18)} ${d}`));
      print('', '');
    },
    whoami() {
      print('', '');
      print('ok', '  김해찬 (Kim Haechan)');
      print('', '  Role    : Backend Developer · AX');
      print('', '  Focus   : AI 생산성 극대화 & 워크플로우 병목 해결');
      print('', '  Patterns: Intent · Context · ADR · Spec · Plan · Backlog · Guardrail');
      print('', '  AI Tools: Claude, ChatGPT, Antigravity, Orca, Aside, Gemini, NotebookLM');
      print('', '  Major   : 국민대 정보보안암호수학과');
      print('', '  Email   : gibbm1127@naver.com');
      print('', '');
    },
    ls() {
      print('', '');
      print('cmd', '  about/  skills/  projects/  career/  contact/');
      print('', '');
    },
    projects() {
      print('', '');
      PROJECT_SUMMARIES.forEach(p => {
        print('cmd', `  [${p.index}] ${p.id.padEnd(8)} ${p.name}`);
        print('dim', `                   ${p.sub}`);
      });
      print('', '  → 상세 이동: open hakku | open ssafy | open sns | open cotree');
      print('', '');
    },
    skills() {
      print('', '');
      SKILLS.forEach(([cat, items]) => {
        print('cmd', `  ${cat}`);
        print('',    `    └ ${items.join(', ')}`);
      });
      print('', '');
    },
    'cat about'() {
      print('', '');
      print('ok', '  AI 워크플로우의 병목을 해결하고, 시스템으로 구조화하는 백엔드 개발자.');
      print('', '  Intent·Context·ADR·Spec·Plan·Backlog·Guardrail 패턴으로 AI의 사고를 제어하며,');
      print('', '  도메인과 기술에 대한 깊은 이해를 바탕으로 개발과 삶을 AX하고 있습니다.');
      print('', '');
    },
    'cat ax'() {
      print('', '');
      AX_PATTERNS.forEach(p => {
        print('cmd', `  [${p.step}] ${p.key} (${p.ko})`);
        print('',    `      ${p.desc}`);
      });
      print('', '');
    },
    'cat skills'() { commands.skills?.(); },
    'cat projects'() { commands.projects?.(); },
    'cat contact'() {
      print('', '');
      print('ok',  '  gibbm1127@naver.com');
      print('cmd', '  github.com/k-haechan');
      print('', '');
    },
    clear() { setLines([]); },
    exit()  { setOpen(false); },
    quit()  { setOpen(false); },
  };

  function run(raw: string) {
    const cmd = raw.trim().toLowerCase();
    print('cmd', `haechan@portfolio:~$ ${raw}`);

    if (cmd === 'hire me' || cmd === 'sudo hire me') {
      print('', '');
      print('ok', '  ✓ Access granted. 함께 일해봐요!');
      print('ok', '  → gibbm1127@naver.com');
      print('', '');
    } else if (cmd.startsWith('open ')) {
      const id = cmd.slice(5).trim();
      const target = PROJECT_SUMMARIES.find(p => p.id === id);
      if (target) {
        print('ok', `  → projects/${target.id}.html 로 이동합니다...`);
        setTimeout(() => { window.location.href = `projects/${target.id}.html`; }, 220);
      } else {
        print('err', `  프로젝트 '${id}'을 찾을 수 없습니다.`);
        print('dim', '  사용: open hakku | ssafy | sns | cotree');
      }
    } else if (cmd.startsWith('cd ')) {
      const id = cmd.slice(3).trim();
      const el = document.getElementById(id);
      if (id === 'projects') window.location.href = '/#projects';
      else if (el) { setOpen(false); el.scrollIntoView({ behavior: 'smooth' }); }
      else {
        print('err', `  섹션 '${id}'을 찾을 수 없습니다.`);
        print('dim', '  사용: cd about | skills | projects | career | contact');
      }
    } else if (cmd.startsWith('cat ')) {
      const target = cmd.slice(4).replace(/\.txt$/, '').trim();
      const key = `cat ${target}`;
      if (Object.hasOwn(commands, key)) commands[key]?.();
      else {
        print('err', `  cat: ${target}: No such file`);
        print('dim', '  사용: cat about | ax | skills | projects | contact');
      }
    } else if (Object.hasOwn(commands, cmd)) {
      commands[cmd]?.();
    } else if (cmd !== '') {
      print('err', `  command not found: ${raw}`);
      print('dim', '  "help" 를 입력해보세요.');
    }
  }

  return (
    <div id="terminalOverlay" className={`terminal-overlay${open ? ' open' : ''}`} aria-hidden={!open} inert={!open}
      onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <div className="terminal-window" role="dialog" aria-modal="true" aria-label="포트폴리오 터미널">
        <div className="terminal-titlebar">
          <span className="tb-dot tb-red" />
          <span className="tb-dot tb-yellow" />
          <span className="tb-dot tb-green" />
          <span className="tb-title">haechan@portfolio: ~</span>
        </div>
        <div id="terminalBody" ref={body} className="terminal-body">
          {lines.map(({ kind, text }, index) => <div key={index} className={`terminal-line${kind ? ' ' + kind : ''}`}>{text}</div>)}
        </div>
        <div className="terminal-input-line">
          <span className="terminal-prompt">haechan@portfolio:~$</span>
          <input id="terminalInput" ref={input} type="text" autoComplete="off" spellCheck={false} aria-label="terminal input"
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                run(event.currentTarget.value);
                event.currentTarget.value = '';
              }
              if (event.key === 'Escape') setOpen(false);
              event.stopPropagation();
            }} />
        </div>
      </div>
    </div>
  );
}
