import { useNavigate } from 'react-router-dom';
import { CHAPTERS } from './constants';
import { useProbeActions } from '../context/ProbeContext';

export function useChapterNav(chapterKey) {
  const navigate = useNavigate();
  const { setChapterStatus, setPath } = useProbeActions();

  const index = CHAPTERS.findIndex((c) => c.key === chapterKey);
  const prevPath = index > 0 ? CHAPTERS[index - 1].path : '/map';
  const nextPath = index >= 0 && index < CHAPTERS.length - 1 ? CHAPTERS[index + 1].path : '/complete';

  function goBack() {
    setPath(prevPath);
    navigate(prevPath);
  }

  function handleSkip() {
    setChapterStatus(chapterKey, 'skipped');
    setPath(nextPath);
    navigate(nextPath);
  }

  function handleContinue() {
    setChapterStatus(chapterKey, 'done');
    setPath(nextPath);
    navigate(nextPath);
  }

  return { goBack, handleSkip, handleContinue };
}
