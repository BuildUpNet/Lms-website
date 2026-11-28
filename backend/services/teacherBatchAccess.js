export const replaceTeacherBatchAccess = async (connection, teacherId, batchIds) => {
  const uniqueBatchIds = [...new Set(batchIds.map(Number))];
  if (uniqueBatchIds.length) {
    const [batches] = await connection.query(
      "SELECT id FROM batches WHERE id IN (?) FOR UPDATE",
      [uniqueBatchIds]
    );
    if (batches.length !== uniqueBatchIds.length) return false;
  }

  await connection.query("DELETE FROM teacher_batch_access WHERE teacher_id = ?", [teacherId]);
  if (uniqueBatchIds.length) {
    await connection.query(
      "INSERT INTO teacher_batch_access (teacher_id, batch_id) VALUES ?",
      [uniqueBatchIds.map((batchId) => [teacherId, batchId])]
    );
  }
  return true;
};
