<?php
$flash_ok  = $this->session->flashdata('users_success');
$flash_err = $this->session->flashdata('users_error');
?>
<div class="row">
    <div class="col-12">
        <div class="card">
            <div class="card-body">
<?php if ($mode === 'list'): ?>
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h5 class="mb-0">Users &amp; rights</h5>
                    <div class="d-flex gap-2">
                        <a href="<?php echo base_url('roles'); ?>" class="btn btn-light border"><i class="mdi mdi-shield-account-outline me-1"></i>Manage Roles</a>
                        <a href="<?php echo base_url('users/add'); ?>" class="btn btn-primary"><i class="mdi mdi-account-plus me-1"></i>Add User</a>
                    </div>
                </div>
                <p class="text-muted">Choose a <strong>role</strong> for every user. <strong>Admin</strong> can do everything and manage users; every other role gets ready-made rights (List/View, Create, Edit, Delete per module) that you can fine-tune. Roles can be created and changed in <a href="<?php echo base_url('roles'); ?>">Manage Roles</a>.</p>
                <div class="table-responsive">
                <table class="table table-hover table-bordered align-middle">
                    <thead><tr><th>#</th><th>Name</th><th>Username (login)</th><th>Role</th><th>Modules</th><th>Last login</th><th>Status</th><th style="width:110px">Action</th></tr></thead>
                    <tbody>
                    <?php foreach ($users as $u):
                        $role_label = isset($roles[$u->role]) ? $roles[$u->role][0] : ucfirst($u->role);
                        $role_class = $u->role === 'admin' ? 'bg-primary' : ($u->role === 'viewer' ? 'bg-info' : 'bg-secondary');
                    ?>
                        <tr>
                            <td><?php echo (int) $u->id; ?></td>
                            <td><?php echo htmlspecialchars($u->display_name); ?></td>
                            <td><?php echo htmlspecialchars($u->username); ?></td>
                            <td><span class="badge <?php echo $role_class; ?>"><?php echo htmlspecialchars($role_label); ?></span></td>
                            <td><?php echo $u->role === 'admin' ? 'All' : (int) $u->module_count; ?></td>
                            <td>
                                <?php if ($u->last_login && $u->last_login !== '0000-00-00 00:00:00'):
                                    $ts = strtotime($u->last_login); $diff = time() - $ts;
                                    if ($diff < 60) { $ago = 'just now'; }
                                    elseif ($diff < 3600) { $ago = floor($diff / 60) . ' min ago'; }
                                    elseif ($diff < 86400) { $ago = floor($diff / 3600) . ' hr ago'; }
                                    elseif ($diff < 86400 * 30) { $ago = floor($diff / 86400) . ' day' . (floor($diff / 86400) > 1 ? 's' : '') . ' ago'; }
                                    else { $ago = ''; } ?>
                                    <?php echo date('d-m-Y, g:i A', $ts); ?>
                                    <?php if ($ago !== ''): ?><br><small class="text-muted"><?php echo $ago; ?></small><?php endif; ?>
                                <?php else: ?>
                                    <span class="text-muted">Never logged in</span>
                                <?php endif; ?>
                            </td>
                            <td>
                                <?php if ((int) $u->activated === 1): ?>
                                    <a class="label active-btn" href="<?php echo base_url('users/toggle/' . (int) $u->id); ?>" title="Active - click to deactivate" data-swal-title="Deactivate this user?" data-swal-text="He will no longer be able to log in." data-swal-btn="Yes, deactivate!"><span class="badge badge-success">Active</span></a>
                                <?php else: ?>
                                    <a class="label deactive-btn" href="<?php echo base_url('users/toggle/' . (int) $u->id); ?>" title="Deactive - click to activate" data-swal-title="Activate this user?" data-swal-text="He will be able to log in again." data-swal-btn="Yes, activate!"><span class="badge badge-danger">Deactive</span></a>
                                <?php endif; ?>
                            </td>
                            <td>
                                <a type="button" href="<?php echo base_url('users/edit/' . (int) $u->id); ?>" class="edit_btn btn btn-sm btn-icon" title="Edit Record"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" class="eva eva-edit-2-outline"><g data-name="Layer 2"><g data-name="edit-2"><rect width="24" height="24" opacity="0"></rect><path d="M19 20H5a1 1 0 0 0 0 2h14a1 1 0 0 0 0-2z"></path><path d="M5 18h.09l4.17-.38a2 2 0 0 0 1.21-.57l9-9a1.92 1.92 0 0 0-.07-2.71L16.66 2.6A2 2 0 0 0 14 2.53l-9 9a2 2 0 0 0-.57 1.21L4 16.91a1 1 0 0 0 .29.8A1 1 0 0 0 5 18zM15.27 4L18 6.73l-2 1.95L13.32 6zm-8.9 8.91L12 7.32l2.7 2.7-5.6 5.6-3 .28z"></path></g></g></svg></a>
                                <a type="button" href="<?php echo base_url('users/delete/' . (int) $u->id); ?>" class="delete_btn btn btn-sm btn-icon" title="Delete Record" data-swal-title="Are you sure?" data-swal-text="This user will be deleted permanently. You won't be able to revert this!" data-swal-btn="Yes, delete it!"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" class="eva eva-trash-2-outline"><g data-name="Layer 2"><g data-name="trash-2"><rect width="24" height="24" opacity="0"></rect><path d="M21 6h-5V4.33A2.42 2.42 0 0 0 13.5 2h-3A2.42 2.42 0 0 0 8 4.33V6H3a1 1 0 0 0 0 2h1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8h1a1 1 0 0 0 0-2zM10 4.33c0-.16.21-.33.5-.33h3c.29 0 .5.17.5.33V6h-4zM18 19a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V8h12z"></path><path d="M9 17a1 1 0 0 0 1-1v-4a1 1 0 0 0-2 0v4a1 1 0 0 0 1 1z"></path><path d="M15 17a1 1 0 0 0 1-1v-4a1 1 0 0 0-2 0v4a1 1 0 0 0 1 1z"></path></g></g></svg></a>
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
    $is_edit = !empty($user);
    $groups = array();
    foreach ($modules as $key => $m) { $groups[$m[1]][$key] = $m[0]; }
?>
                <style>
                    .uf-head { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:18px; }
                    .uf-head h5 { margin:0; font-size:20px; font-weight:700; color:#1d2540; }
                    .uf-head small { color:#7a859e; }
                    .uf-card { border:1px solid #e3e7f0; border-radius:12px; background:#fff; padding:18px 20px; height:100%; }
                    .uf-card h6 { font-size:13px; letter-spacing:.7px; text-transform:uppercase; color:#0016A3; font-weight:700; margin:0 0 14px; }
                    .uf-field { margin-bottom:14px; }
                    .uf-field label { display:block; font-size:13px; font-weight:600; color:#3a4560; margin-bottom:5px; }
                    .uf-field label small { font-weight:400; color:#8a94ab; }
                    .uf-input { position:relative; }
                    .uf-input > i { position:absolute; left:12px; top:50%; transform:translateY(-50%); color:#9aa5c0; font-size:18px; pointer-events:none; }
                    .uf-input .form-control { padding-left:38px; height:42px; border-radius:8px; }
                    .uf-input .uf-eye { position:absolute; right:6px; top:50%; transform:translateY(-50%); border:0; background:none; color:#7a859e; padding:6px 8px; cursor:pointer; }
                    .role-grid { display:grid; grid-template-columns:1fr; gap:8px; max-height:340px; overflow:auto; padding-right:2px; }
                    .role-opt { position:relative; margin:0; cursor:pointer; }
                    .role-opt input { position:absolute; opacity:0; pointer-events:none; }
                    .role-opt .role-box { display:block; border:1.5px solid #e3e7f0; border-radius:10px; padding:9px 12px 9px 40px; transition:.15s; background:#fff; position:relative; }
                    .role-opt .role-box::before { content:""; position:absolute; left:13px; top:13px; width:16px; height:16px; border:2px solid #b8c0d6; border-radius:50%; background:#fff; transition:.15s; }
                    .role-opt .role-box b { display:block; font-size:14px; color:#1d2540; }
                    .role-opt .role-box span { display:block; font-size:12px; color:#7a859e; line-height:1.35; margin-top:1px; }
                    .role-opt:hover .role-box { border-color:#9fb0ff; }
                    .role-opt input:checked + .role-box { border-color:#0016A3; background:#f3f5ff; }
                    .role-opt input:checked + .role-box::before { border-color:#0016A3; background:radial-gradient(#0016A3 0 4px, #fff 5px); }
                    .role-opt input:focus-visible + .role-box { outline:2px solid #0016A3; outline-offset:2px; }
                    .perm-note { font-size:12px; color:#7a859e; }
                    .admin-note { display:none; border:1.5px dashed #9fb0ff; background:#f3f5ff; border-radius:10px; padding:26px 18px; text-align:center; color:#2b3a67; }
                    .admin-note b { display:block; font-size:16px; margin-bottom:4px; }
                    .uf-actions { display:flex; justify-content:flex-end; gap:10px; margin-top:18px; padding-top:16px; border-top:1px solid #eef0f6; }
                    @media (max-width: 575px) { .uf-actions .btn { flex:1; } }
                </style>
                <div class="uf-head">
                    <div>
                        <h5><?php echo $is_edit ? 'Edit User' : 'Add User'; ?></h5>
                        <small><?php echo $is_edit ? 'Change the details or rights of this user.' : 'Create a login and choose what this user can do.'; ?></small>
                    </div>
                    <a href="<?php echo base_url('users'); ?>" class="btn btn-light border"><i class="mdi mdi-arrow-left me-1"></i>Back to users</a>
                </div>
                <form action="<?php echo base_url('users/save'); ?>" method="post" autocomplete="off" id="user_form">
                    <input type="hidden" name="id" value="<?php echo $is_edit ? (int) $user->id : 0; ?>">
                    <?php $cur_role = $is_edit ? $user->role : 'staff'; ?>
                    <div class="row g-3">
                        <div class="col-lg-5">
                            <div class="uf-card">
                                <h6>Account</h6>
                                <div class="uf-field">
                                    <label for="uf_name">Name <span class="text-danger">*</span></label>
                                    <div class="uf-input"><i class="mdi mdi-account-outline"></i>
                                        <input type="text" id="uf_name" name="display_name" class="form-control" required placeholder="Full name" value="<?php echo $is_edit ? htmlspecialchars($user->display_name) : ''; ?>"></div>
                                </div>
                                <div class="uf-field">
                                    <label for="uf_user">Username (e-mail) <span class="text-danger">*</span></label>
                                    <div class="uf-input"><i class="mdi mdi-email-outline"></i>
                                        <input type="email" id="uf_user" name="username" class="form-control" required placeholder="name@example.com" value="<?php echo $is_edit ? htmlspecialchars($user->username) : ''; ?>"></div>
                                </div>
                                <div class="uf-field">
                                    <label for="uf_pass">Password <?php echo $is_edit ? '<small>(leave blank to keep the current password)</small>' : '<span class="text-danger">*</span> <small>(minimum 8 characters)</small>'; ?></label>
                                    <div class="uf-input"><i class="mdi mdi-lock-outline"></i>
                                        <input type="password" id="uf_pass" name="password" class="form-control" minlength="8" autocomplete="new-password" placeholder="<?php echo $is_edit ? 'Unchanged' : 'Set a password'; ?>" <?php echo $is_edit ? '' : 'required'; ?> style="padding-right:42px">
                                        <button type="button" class="uf-eye" id="uf_eye" aria-label="Show or hide password"><i class="mdi mdi-eye-outline" style="position:static;transform:none;pointer-events:none"></i></button></div>
                                </div>
                                <div class="uf-field mb-0">
                                    <label>Role</label>
                                    <div class="role-grid" id="role_grid">
                                        <?php foreach ($roles as $rk => $r): ?>
                                            <label class="role-opt">
                                                <input type="radio" name="role" value="<?php echo htmlspecialchars($rk); ?>" <?php echo $cur_role === $rk ? 'checked' : ''; ?>>
                                                <span class="role-box"><b><?php echo htmlspecialchars($r[0]); ?></b><span><?php echo htmlspecialchars($r[1]); ?></span></span>
                                            </label>
                                        <?php endforeach; ?>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="col-lg-7">
                            <div class="uf-card">
                                <h6>Rights per module</h6>
                                <div class="admin-note" id="admin_note"><b>Admin &ndash; full access</b>Can open, create, edit and delete everything, and manage users. No module rights to choose.</div>
                                <div id="modules_box">
                                    <div class="perm-note mb-2">Picking a role fills the rights below with its defaults. You can still change anything for this user.</div>
                                    <?php $this->load->view('includes/rights_matrix', array('modules' => $modules, 'actions' => $actions, 'allowed' => $allowed)); ?>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="uf-actions">
                        <a href="<?php echo base_url('users'); ?>" class="btn btn-light border">Cancel</a>
                        <button type="submit" class="btn btn-primary waves-effect waves-light"><i class="mdi mdi-check me-1"></i><?php echo $is_edit ? 'Save changes' : 'Create user'; ?></button>
                    </div>
                </form>
                <script>
                (function () {
                    var PRESETS = <?php
                        $presets = array();
                        foreach ($roles as $rk => $r) { $presets[$rk] = array('desc' => $r[1], 'admin' => $rk === 'admin', 'matrix' => (object) permission_role_matrix($rk)); }
                        echo json_encode($presets);
                    ?>;
                    var roleInputs = document.querySelectorAll('input[name=role]');
                    var box = document.getElementById('modules_box');
                    var adminNote = document.getElementById('admin_note');
                    function curRole() { var r = document.querySelector('input[name=role]:checked'); return r ? r.value : 'staff'; }
                    function fillFromRole() { var p = PRESETS[curRole()] || { matrix: {} }; RightsMatrix.fill(p.matrix); }
                    function showRole() {
                        var p = PRESETS[curRole()] || {};
                        box.style.display = p.admin ? 'none' : 'block';
                        adminNote.style.display = p.admin ? 'block' : 'none';
                    }
                    roleInputs.forEach(function (r) { r.addEventListener('change', function () { fillFromRole(); showRole(); }); });
                    // show / hide password
                    var eye = document.getElementById('uf_eye'), pw = document.getElementById('uf_pass');
                    eye.addEventListener('click', function () {
                        var show = pw.type === 'password'; pw.type = show ? 'text' : 'password';
                        eye.firstChild.className = show ? 'mdi mdi-eye-off-outline' : 'mdi mdi-eye-outline';
                    });
                    <?php if (!$is_edit): ?>fillFromRole();<?php endif; ?>
                    showRole();
                })();
                </script>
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
