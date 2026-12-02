import { Router } from 'express';

import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { validateMiddleware } from '../../middlewares/validate.middleware.js';
import { alunosController } from '../../controllers/alunos.controller.js';
import {
  atualizarAlunoSchema,
  criarAlunoSchema,
  idAlunoSchema,
} from './alunos.validators.js';

const alunosRoutes = Router();

alunosRoutes.use(authMiddleware);

alunosRoutes.get('/', alunosController.listar);

alunosRoutes.post(
  '/',
  validateMiddleware(criarAlunoSchema),
  alunosController.criar
);

alunosRoutes.get(
  '/:id',
  validateMiddleware(idAlunoSchema),
  alunosController.buscarPorId
);

alunosRoutes.put(
  '/:id',
  validateMiddleware(atualizarAlunoSchema),
  alunosController.atualizar
);

alunosRoutes.patch(
  '/:id/inativar',
  validateMiddleware(idAlunoSchema),
  alunosController.inativar
);

export default alunosRoutes;
