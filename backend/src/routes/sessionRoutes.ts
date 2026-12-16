import { Router } from 'express';
import {
  createSession,
  getSession,
  startSession,
  updatePhase,
  resetSession,
  endSession,
  getTeacherSessions,
  deleteSession,
} from '../controllers/sessionController';
import { getTeams, addTeam, updatePawn, updateTeamPresence, removeTeam } from '../controllers/teamController';
import {
  getSubmissions,
  submitLkpd,
  gradeSubmission,
  exportExcel,
} from '../controllers/submissionController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

// Sesi Kelas
router.post('/', authMiddleware as any, createSession as any);
router.post('/create', authMiddleware as any, createSession as any);
router.get('/my/list', authMiddleware as any, getTeacherSessions as any);
router.get('/:roomCode', getSession);
router.post('/:roomCode/start', authMiddleware as any, startSession);
router.patch('/:roomCode/phase', authMiddleware as any, updatePhase);
router.post('/:roomCode/reset', authMiddleware as any, resetSession);
router.post('/:roomCode/end', authMiddleware as any, endSession);
router.delete('/:roomCode', authMiddleware as any, deleteSession as any);

// Tim & Pion
router.get('/:roomCode/teams', getTeams);
router.post('/:roomCode/teams', addTeam);
router.post('/:roomCode/teams/:teamNumber/presence', updateTeamPresence);
router.delete('/:roomCode/teams/:teamNumber', authMiddleware as any, removeTeam);
router.patch('/:roomCode/teams/:teamId/pawn', updatePawn);

// LKPD & Penilaian
router.get('/:roomCode/submissions', getSubmissions);
router.post('/:roomCode/submissions/lkpd', submitLkpd);
router.patch('/submissions/:id/grade', authMiddleware as any, gradeSubmission);

// Media Upload & Ekspor
router.get('/:roomCode/export/excel', exportExcel);

export default router;
