<?php
session_start();
if (!isset($_SESSION['eventos'])) {
    $_SESSION['eventos'] = [
        1 => ['titulo' => 'Semana de Tecnologia', 'data' => '2026-12-15', 'vagas' => 40],
        2 => ['titulo' => 'Feira de Ciências',    'data' => '2026-12-20', 'vagas' => 100],
    ];
}
$eventos = &$_SESSION['eventos'];
$editando = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = (int)($_POST['id'] ?? 0);
    $dados = [
        'titulo' => htmlspecialchars(trim($_POST['titulo'])),
        'data'   => $_POST['data'],
        'vagas'  => (int)$_POST['vagas'],
    ];
    if ($id > 0) { $eventos[$id] = $dados; }                 // UPDATE
    else { $eventos[$eventos ? max(array_keys($eventos)) + 1 : 1] = $dados; } // CREATE
    header('Location: crud.php'); exit;
}
if (($_GET['acao'] ?? '') === 'excluir') {                    // DELETE
    unset($eventos[(int)$_GET['id']]);
    header('Location: crud.php'); exit;
}
if (($_GET['acao'] ?? '') === 'editar') {
  // dados para UPDATE
    $id = (int)$_GET['id'];
    if (isset($eventos[$id])) { $editando = $eventos[$id] + ['id' => $id]; }
}
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CRUD de eventos | UniEventos</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <main>
    <h1>CRUD de eventos</h1>
    <form method="post">
      <input type="hidden" name="id" value="<?= $editando['id'] ?? 0 ?>">
      <label>Título <input type="text" name="titulo" value="<?= $editando['titulo'] ?? '' ?>" required></label>
      <label>Data <input type="date" name="data" value="<?= $editando['data'] ?? '' ?>" required></label>
      <label>Vagas <input type="number" name="vagas" min="1" value="<?= $editando['vagas'] ?? '' ?>" required></label>
      <button type="submit"><?= $editando ? 'Salvar alterações' : 'Cadastrar evento' ?></button>
    </form>
    <table>
      <thead><tr><th>ID</th><th>Título</th><th>Data</th><th>Vagas</th><th>Ações</th></tr></thead>
      <tbody>
      <?php foreach ($eventos as $id => $e): ?>                <!-- READ -->
        <tr>
          <td><?= $id ?></td><td><?= $e['titulo'] ?></td><td><?= $e['data'] ?></td><td><?= $e['vagas'] ?></td>
          <td><a href="crud.php?acao=editar&id=<?= $id ?>">Editar</a>
              <a href="crud.php?acao=excluir&id=<?= $id ?>" onclick="return confirm('Excluir este evento?')">Excluir</a></td>
        </tr>
      <?php endforeach; ?>
      </tbody>
    </table>
    <a href="dashboard.html">Voltar ao painel</a>
  </main>
</body>
</html>
