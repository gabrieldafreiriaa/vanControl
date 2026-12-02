import { alunosService } from './alunos.service.js';

async function listar(req, res, next) {
  try {
    const alunos = await alunosService.listar(
      req.usuario.organizacaoId
    );

    return res.status(200).json(alunos);
  } catch (error) {
    return next(error);
  }
}

async function buscarPorId(req, res, next) {
  try {
    const aluno = await alunosService.buscarPorId(
      req.validated.params.id,
      req.usuario.organizacaoId
    );

    return res.status(200).json(aluno);
  } catch (error) {
    return next(error);
  }
}

async function criar(req, res, next) {
  try {
    const aluno = await alunosService.criar(
      req.validated.body,
      req.usuario.organizacaoId
    );

    return res.status(201).json(aluno);
  } catch (error) {
    return next(error);
  }
}

async function atualizar(req, res, next) {
  try {
    const aluno = await alunosService.atualizar(
      req.validated.params.id,
      req.validated.body,
      req.usuario.organizacaoId
    );

    return res.status(200).json(aluno);
  } catch (error) {
    return next(error);
  }
}

async function inativar(req, res, next) {
  try {
    const aluno = await alunosService.inativar(
      req.validated.params.id,
      req.usuario.organizacaoId
    );

    return res.status(200).json(aluno);
  } catch (error) {
    return next(error);
  }
}

export const alunosController = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  inativar,
};