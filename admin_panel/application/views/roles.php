<?php
$flash_ok  = $this->session->flashdata('roles_success');
$flash_err = $this->session->flashdata('roles_error');
?>
<div class="row">
    <div class="col-12">
        <div class="card">
            <div class="card-body">
<?php if ($mode === 'list'): ?>
                <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                    <h5 class="mb-0">Roles</h5>
                    <div class="d-flex gap-2">
                        <a href="<?php echo base_url('users'); ?>" class="btn btn-light border"><i class="mdi mdi-account-multiple-outline me-1"></i>Users</a>
                        <a href="<?php echo base_url('roles/add'); ?>" class="btn btn-primary"><i class="mdi mdi-plus me-1"></i>Add Role</a>
                    </div>
                </div>
                <p class="text-muted">A role is a ready-made set of rights (List/View, Create, Edit, Delete for every module). Create as many roles as you need, then pick one while adding a user in <a href="<?php echo base_url('users'); ?>">Users</a>.</p>
                <div class="table-responsive">
                <table class="table table-hover table-bordered align-middle">
                    <thead><tr><th style="width:50px">#</th><th>Role</th><th>Description</th><th>Modules</th><th>Users</th><th style="width:110px">Action</th></tr></thead>
                    <tbody>
                    <?php $i = 0; foreach ($roles as $r): $i++; $sys = (int) $r->is_system === 1; ?>
                        <tr>
                            <td><?php echo $i; ?></td>
                            <td><b><?php echo htmlspecialchars($r->label); ?></b>
                                <?php if ($r->role_key === 'admin'): ?><span class="badge bg-primary ms-1">Built-in</span>
                                <?php elseif ($sys): ?><span class="badge bg-secondary ms-1">Built-in</span><?php endif; ?></td>
                            <td class="text-muted"><?php echo htmlspecialchars((string) $r->description); ?></td>
                            <td><?php echo $r->role_key === 'admin' ? 'All' : ($sys ? '-' : (int) $r->module_count); ?></td>
                            <td><?php echo (int) $r->user_count; ?></td>
                            <td>
                                <a href="<?php echo base_url('roles/edit/' . (int) $r->id); ?>" class="edit_btn btn btn-sm btn-icon" title="Edit Role"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" class="eva eva-edit-2-outline"><g data-name="Layer 2"><g data-name="edit-2"><rect width="24" height="24" opacity="0"></rect><path d="M19 20H5a1 1 0 0 0 0 2h14a1 1 0 0 0 0-2z"></path><path d="M5 18h.09l4.17-.38a2 2 0 0 0 1.21-.57l9-9a1.92 1.92 0 0 0-.07-2.71L16.66 2.6A2 2 0 0 0 14 2.53l-9 9a2 2 0 0 0-.57 1.21L4 16.91a1 1 0 0 0 .29.8A1 1 0 0 0 5 18zM15.27 4L18 6.73l-2 1.95L13.32 6zm-8.9 8.91L12 7.32l2.7 2.7-5.6 5.6-3 .28z"></path></g></g></svg></a>
                                <?php if (!$sys): ?>
                                <a href="<?php echo base_url('roles/delete/' . (int) $r->id); ?>" class="delete_btn btn btn-sm btn-icon" title="Delete Role" data-swal-title="Delete this role?" data-swal-text="<?php echo (int) $r->user_count > 0 ? 'Users still have this role, so it cannot be deleted until you change their role.' : 'This role will be deleted permanently. You won\'t be able to revert this!'; ?>" data-swal-btn="Yes, delete it!"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" class="eva eva-trash-2-outline"><g data-name="Layer 2"><g data-name="trash-2"><rect width="24" height="24" opacity="0"></rect><path d="M21 6h-5V4.33A2.42 2.42 0 0 0 13.5 2h-3A2.42 2.42 0 0 0 8 4.33V6H3a1 1 0 0 0 0 2h1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8h1a1 1 0 0 0 0-2zM10 4.33c0-.16.21-.33.5-.33h3c.29 0 .5.17.5.33V6h-4zM18 19a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V8h12z"></path><path d="M9 17a1 1 0 0 0 1-1v-4a1 1 0 0 0-2 0v4a1 1 0 0 0 1 1z"></path><path d="M15 17a1 1 0 0 0 1-1v-4a1 1 0 0 0-2 0v4a1 1 0 0 0 1 1z"></path></g></g></svg></a>
                                <?php endif; ?>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                    </tbody>
                </table>
                </div>
                <script>
                document.addEventListener('click', function (e) {
                    var a = e.target.closest('a[data-swal-title]');
                    if (!a) { return; }
                    e.preventDefault();
                    Swal.mixin({ customClass: { confirmButton: 'btn btn-success mx-1', cancelButton: 'btn btn-danger mx-1' }, buttonsStyling: false })
                        .fire({ title: a.getAttribute('data-swal-title'), text: a.getAttribute('data-swal-text'), icon: 'warning',
                                showCancelButton: true, confirmButtonColor: '#34c38f', cancelButtonColor: '#f03b3b',
                                confirmButtonText: a.getAttribute('data-swal-btn'), cancelButtonText: 'No, cancel!' })
                        .then(function (r) { if (r.value || r.isConfirmed) { window.location.href = a.href; } });
                });
                </script>

<?php else:
    $is_edit = !empty($role);
    $locked  = $is_edit && (int) $role->is_system === 1;
    $is_admin_role = $is_edit && $role->role_key === 'admin';
?>
                <style>
                    .uf-head { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:18px; }
                    .uf-head h5 { margin:0; font-size:20px; font-weight:700; color:#1d2540; }
                    .uf-head small { color:#7a859e; }
                    .uf-card { border:1px solid #e3e7f0; border-radius:12px; background:#fff; padding:18px 20px; height:100%; }
                    .uf-card h6 { font-size:13px; letter-spacing:.7px; text-transform:uppercase; color:#0016A3; font-weight:700; margin:0 0 14px; }
                    .uf-field { margin-bottom:14px; }
                    .uf-field label { display:block; font-size:13px; font-weight:600; color:#3a4560; margin-bottom:5px; }
                    .uf-field .form-control { border-radius:8px; }
                    .uf-actions { display:flex; justify-content:flex-end; gap:10px; margin-top:18px; padding-top:16px; border-top:1px solid #eef0f6; }
                    .lock-note { border:1.5px dashed #9fb0ff; background:#f3f5ff; border-radius:10px; padding:26px 18px; text-align:center; color:#2b3a67; }
                    .lock-note b { display:block; font-size:16px; margin-bottom:4px; }
                    .apply-box { background:#fff8e6; border:1px solid #f3dca0; border-radius:10px; padding:10px 14px; margin-top:14px; font-size:13px; color:#6b5200; }
                    .apply-box label { margin:0; cursor:pointer; display:flex; gap:9px; align-items:flex-start; }
                    @media (max-width: 575px) { .uf-actions .btn { flex:1; } }
                </style>
                <div class="uf-head">
                    <div>
                        <h5><?php echo $is_edit ? 'Edit Role' : 'Add Role'; ?></h5>
                        <small>Choose the name and the default rights of this role.</small>
                    </div>
                    <a href="<?php echo base_url('roles'); ?>" class="btn btn-light border"><i class="mdi mdi-arrow-left me-1"></i>Back to roles</a>
                </div>
                <form action="<?php echo base_url('roles/save'); ?>" method="post" autocomplete="off">
                    <input type="hidden" name="id" value="<?php echo $is_edit ? (int) $role->id : 0; ?>">
                    <div class="row g-3">
                        <div class="col-lg-4">
                            <div class="uf-card">
                                <h6>Role</h6>
                                <div class="uf-field">
                                    <label for="r_label">Role name <span class="text-danger">*</span></label>
                                    <input type="text" id="r_label" name="label" class="form-control" required maxlength="100" placeholder="e.g. Night Shift Receptionist" value="<?php echo $is_edit ? htmlspecialchars($role->label) : ''; ?>">
                                </div>
                                <div class="uf-field mb-0">
                                    <label for="r_desc">Description <small class="text-muted fw-normal">(optional)</small></label>
                                    <textarea id="r_desc" name="description" rows="3" maxlength="255" class="form-control" placeholder="What can this role do?"><?php echo $is_edit ? htmlspecialchars((string) $role->description) : ''; ?></textarea>
                                </div>
                                <?php if ($is_edit && !$locked && $user_count > 0): ?>
                                    <div class="apply-box">
                                        <label><input type="checkbox" name="apply_users" value="1" checked style="margin-top:3px">
                                            <span><b>Also update the <?php echo (int) $user_count; ?> user<?php echo $user_count > 1 ? 's' : ''; ?> who already have this role.</b><br>Untick to change the role only for users you add from now on.</span></label>
                                    </div>
                                <?php endif; ?>
                            </div>
                        </div>
                        <div class="col-lg-8">
                            <div class="uf-card">
                                <h6>Rights per module</h6>
                                <?php if ($locked): ?>
                                    <div class="lock-note"><b><?php echo $is_admin_role ? 'Admin - full access' : 'Custom - no preset'; ?></b>
                                        <?php echo $is_admin_role ? 'Admin always has every right and can manage users and roles. This cannot be changed; you can only rename it.' : 'Users with this role get their rights chosen one by one in Users. There is nothing to set here; you can only rename it.'; ?></div>
                                <?php else: ?>
                                    <?php $this->load->view('includes/rights_matrix', array('modules' => $modules, 'actions' => $actions, 'allowed' => $allowed)); ?>
                                <?php endif; ?>
                            </div>
                        </div>
                    </div>
                    <div class="uf-actions">
                        <a href="<?php echo base_url('roles'); ?>" class="btn btn-light border">Cancel</a>
                        <button type="submit" class="btn btn-primary waves-effect waves-light"><i class="mdi mdi-check me-1"></i><?php echo $is_edit ? 'Save changes' : 'Create role'; ?></button>
                    </div>
                </form>
<?php endif; ?>
            </div>
        </div>
    </div>
</div>

<?php $this->load->view('includes/footer'); ?>
<?php if ($flash_ok): ?><script>showToast('success', <?php echo json_encode(htmlspecialchars($flash_ok)); ?>);</script><?php endif; ?>
<?php if ($flash_err): ?><script>showToast('error', <?php echo json_encode($flash_err); ?>);</script><?php endif; ?>
</body>
</html>
