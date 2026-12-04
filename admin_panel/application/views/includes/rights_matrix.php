<?php
/**
 * Shared "Rights per module" editor (used by Admin > Users and Admin > Roles).
 * In : $modules (permission_modules()), $actions (permission_actions()), $allowed (module_key => array(view,add,edit,delete => 0/1))
 * Out: form fields perm[module_key][view|add|edit|delete] = 1
 * JS : window.RightsMatrix.fill(matrix) / .count() / .setLocked(bool)
 */
$rm_groups = array();
foreach ($modules as $rm_key => $rm_m) { $rm_groups[$rm_m[1]][$rm_key] = $rm_m[0]; }
$rm_icons = array('view' => 'mdi-eye-outline', 'add' => 'mdi-plus-circle-outline', 'edit' => 'mdi-pencil-outline', 'delete' => 'mdi-trash-can-outline');
$rm_short = array('view' => 'View', 'add' => 'Create', 'edit' => 'Edit', 'delete' => 'Delete');
?>
<style>
    .rm { --rm-view:#2f6fed; --rm-add:#12a56b; --rm-edit:#e29a0b; --rm-delete:#e5484d; }
    .rm-top { display:flex; flex-wrap:wrap; gap:10px 14px; align-items:center; margin-bottom:12px; }
    .rm-search { position:relative; flex:1 1 200px; max-width:300px; }
    .rm-search i { position:absolute; left:11px; top:50%; transform:translateY(-50%); color:#9aa5c0; font-size:18px; pointer-events:none; }
    .rm-search input { padding-left:36px; height:38px; border-radius:8px; }
    .rm-count { font-size:12.5px; font-weight:600; color:#2b3a67; background:#eef2ff; border-radius:999px; padding:6px 13px; white-space:nowrap; }
    .rm-bulk { display:flex; align-items:center; flex-wrap:wrap; gap:6px; margin-left:auto; }
    .rm-bulk > b { font-size:12px; color:#7a859e; font-weight:600; margin-right:2px; }
    .rm-bulk button { border:1px solid #d9deee; background:#fff; border-radius:999px; font-size:12px; padding:4px 11px; color:#44506b; cursor:pointer; line-height:1.4; transition:.12s; }
    .rm-bulk button:hover { border-color:#0016A3; color:#0016A3; background:#f3f5ff; }
    .rm-bulk button.clear { color:#c0392b; }
    .rm-bulk button.clear:hover { border-color:#c0392b; background:#fff3f2; color:#c0392b; }
    .rm-hint { font-size:12px; color:#7a859e; margin-bottom:10px; }
    .rm-list { max-height:60vh; overflow:auto; padding-right:4px; }
    .rm-group { border:1px solid #e3e7f0; border-radius:12px; background:#fff; margin-bottom:12px; overflow:hidden; }
    .rm-ghead { display:flex; align-items:center; gap:10px; padding:10px 14px; background:#f6f8ff; cursor:pointer; user-select:none; }
    .rm-ghead .rm-chev { font-size:20px; color:#6a7bd1; transition:transform .15s; }
    .rm-group.collapsed .rm-chev { transform:rotate(-90deg); }
    .rm-group.collapsed .rm-rows { display:none; }
    .rm-gname { font-weight:700; font-size:13px; color:#1d2a63; letter-spacing:.3px; }
    .rm-gcount { font-size:11.5px; color:#6a7bd1; background:#fff; border:1px solid #dfe5fb; border-radius:999px; padding:1px 9px; }
    .rm-gtools { margin-left:auto; display:flex; gap:12px; }
    .rm-gtools a { font-size:12px; color:#4c5fd0; text-decoration:none; font-weight:500; }
    .rm-gtools a:hover { text-decoration:underline; }
    .rm-row { display:flex; align-items:center; gap:10px 14px; padding:9px 14px; border-top:1px solid #f0f2f8; flex-wrap:wrap; }
    .rm-row:hover { background:#fafbff; }
    .rm-row.is-on .rm-name::before { background:#12a56b; }
    .rm-name { flex:1 1 170px; font-size:14px; color:#25304a; font-weight:500; display:flex; align-items:center; gap:9px; min-width:150px; }
    .rm-name::before { content:""; width:8px; height:8px; border-radius:50%; background:#d5dae8; flex:none; transition:.15s; }
    .rm-chips { display:flex; gap:6px; flex-wrap:wrap; }
    .rm-chip { margin:0; cursor:pointer; position:relative; }
    .rm-chip input { position:absolute; opacity:0; pointer-events:none; }
    .rm-chip span { display:inline-flex; align-items:center; gap:4px; border:1.5px solid #dde2f0; background:#fff; color:#8a94ab; border-radius:8px; padding:4px 10px 4px 8px; font-size:12.5px; font-weight:600; transition:.12s; line-height:1.5; }
    .rm-chip span i { font-size:15px; }
    .rm-chip:hover span { border-color:var(--c); color:var(--c); }
    .rm-chip input:checked + span { background:var(--c); border-color:var(--c); color:#fff; box-shadow:0 2px 6px -2px var(--c); }
    .rm-chip input:focus-visible + span { outline:2px solid var(--c); outline-offset:2px; }
    .rm-chip.c-view { --c:var(--rm-view); } .rm-chip.c-add { --c:var(--rm-add); }
    .rm-chip.c-edit { --c:var(--rm-edit); } .rm-chip.c-delete { --c:var(--rm-delete); }
    .rm-full { border:0; background:none; color:#4c5fd0; font-size:12px; padding:4px 6px; cursor:pointer; border-radius:6px; }
    .rm-full:hover { background:#eef2ff; }
    .rm-empty { display:none; text-align:center; color:#8a94ab; padding:26px 0; font-size:14px; }
    .rm.is-locked .rm-list, .rm.is-locked .rm-top, .rm.is-locked .rm-hint { display:none; }
    @media (max-width:575px) { .rm-bulk { margin-left:0; } .rm-full { margin-left:auto; } }
</style>
<div class="rm" id="rm">
    <div class="rm-top">
        <div class="rm-search"><i class="mdi mdi-magnify"></i><input type="search" id="rm_search" class="form-control" placeholder="Search module..."></div>
        <span class="rm-count" id="rm_count">0 modules selected</span>
        <div class="rm-bulk">
            <b>All modules:</b>
            <?php foreach ($rm_short as $ak => $al): ?>
                <button type="button" class="rm-bulk-act" data-act="<?php echo $ak; ?>" title="Tick / untick <?php echo $al; ?> for every module shown"><?php echo $al; ?></button>
            <?php endforeach; ?>
            <button type="button" class="clear" id="rm_clear">Clear all</button>
        </div>
    </div>
    <div class="rm-hint"><b>Create</b>, <b>Edit</b> and <b>Delete</b> automatically include <b>View</b> (you cannot change what you cannot see).</div>
    <div class="rm-list" id="rm_list">
        <?php foreach ($rm_groups as $gname => $items): ?>
            <section class="rm-group">
                <div class="rm-ghead">
                    <i class="mdi mdi-chevron-down rm-chev"></i>
                    <span class="rm-gname"><?php echo htmlspecialchars($gname); ?></span>
                    <span class="rm-gcount">0/<?php echo count($items); ?></span>
                    <span class="rm-gtools"><a href="#" class="grp-all">All rights</a><a href="#" class="grp-none">Clear</a></span>
                </div>
                <div class="rm-rows">
                    <?php foreach ($items as $key => $label): ?>
                        <div class="rm-row" data-module="<?php echo htmlspecialchars($key); ?>" data-label="<?php echo htmlspecialchars(strtolower($label)); ?>">
                            <div class="rm-name"><?php echo htmlspecialchars($label); ?></div>
                            <div class="rm-chips">
                                <?php foreach ($actions as $ak => $al):
                                    $on = isset($allowed[$key][$ak]) && (int) $allowed[$key][$ak] === 1; ?>
                                    <label class="rm-chip c-<?php echo $ak; ?>">
                                        <input class="perm-cb" type="checkbox" data-act="<?php echo $ak; ?>" name="perm[<?php echo htmlspecialchars($key); ?>][<?php echo $ak; ?>]" value="1" <?php echo $on ? 'checked' : ''; ?>>
                                        <span><i class="mdi <?php echo $rm_icons[$ak]; ?>"></i><?php echo $rm_short[$ak]; ?></span>
                                    </label>
                                <?php endforeach; ?>
                            </div>
                            <button type="button" class="rm-full" title="Give every right of this module / remove all">Full</button>
                        </div>
                    <?php endforeach; ?>
                </div>
            </section>
        <?php endforeach; ?>
        <div class="rm-empty" id="rm_empty">No module matches your search.</div>
    </div>
</div>
<script>
(function () {
    var root = document.getElementById('rm');
    var rows = function () { return root.querySelectorAll('.rm-row'); };
    var cbs = function () { return root.querySelectorAll('.perm-cb'); };

    function syncRow(row, changed) {
        var v = row.querySelector('[data-act=view]');
        var others = row.querySelectorAll('[data-act=add],[data-act=edit],[data-act=delete]');
        var any = false; others.forEach(function (o) { if (o.checked) { any = true; } });
        if (changed) {
            var act = changed.getAttribute('data-act');
            if (act !== 'view' && changed.checked) { v.checked = true; }
            if (act === 'view' && !changed.checked) { others.forEach(function (o) { o.checked = false; }); any = false; }
        }
        if (any && !v.checked) { v.checked = true; }
        row.classList.toggle('is-on', !!row.querySelector('.perm-cb:checked'));
    }
    function refresh() {
        var n = 0, total = 0;
        root.querySelectorAll('.rm-group').forEach(function (g) {
            var gn = 0, gt = 0;
            g.querySelectorAll('.rm-row').forEach(function (r) {
                gt++; total++;
                var on = !!r.querySelector('.perm-cb:checked');
                r.classList.toggle('is-on', on);
                if (on) { gn++; n++; }
            });
            g.querySelector('.rm-gcount').textContent = gn + '/' + gt;
        });
        document.getElementById('rm_count').textContent = n + ' of ' + total + ' modules selected';
    }
    function visibleRows() { return Array.prototype.filter.call(rows(), function (r) { return r.style.display !== 'none'; }); }

    cbs().forEach(function (c) { c.addEventListener('change', function () { syncRow(c.closest('.rm-row'), c); refresh(); }); });

    root.querySelectorAll('.rm-full').forEach(function (b) {
        b.addEventListener('click', function () {
            var row = b.closest('.rm-row');
            var on = !row.querySelectorAll('.perm-cb:not(:checked)').length ? false : true;
            row.querySelectorAll('.perm-cb').forEach(function (c) { c.checked = on; });
            refresh();
        });
    });
    root.querySelectorAll('.grp-all,.grp-none').forEach(function (a) {
        a.addEventListener('click', function (e) {
            e.preventDefault(); e.stopPropagation();
            var on = a.classList.contains('grp-all');
            a.closest('.rm-group').querySelectorAll('.rm-row').forEach(function (r) {
                if (r.style.display === 'none') { return; }
                r.querySelectorAll('.perm-cb').forEach(function (c) { c.checked = on; });
            });
            refresh();
        });
    });
    root.querySelectorAll('.rm-ghead').forEach(function (h) {
        h.addEventListener('click', function (e) { if (e.target.closest('a')) { return; } h.parentNode.classList.toggle('collapsed'); });
    });
    root.querySelectorAll('.rm-bulk-act').forEach(function (b) {
        b.addEventListener('click', function () {
            var act = b.getAttribute('data-act'), vr = visibleRows();
            var allOn = vr.every(function (r) { return r.querySelector('[data-act=' + act + ']').checked; });
            vr.forEach(function (r) { var c = r.querySelector('[data-act=' + act + ']'); c.checked = !allOn; syncRow(r, c); });
            refresh();
        });
    });
    document.getElementById('rm_clear').addEventListener('click', function () {
        visibleRows().forEach(function (r) { r.querySelectorAll('.perm-cb').forEach(function (c) { c.checked = false; }); });
        refresh();
    });
    document.getElementById('rm_search').addEventListener('input', function () {
        var q = this.value.trim().toLowerCase(), any = false;
        root.querySelectorAll('.rm-group').forEach(function (g) {
            var shown = false;
            g.querySelectorAll('.rm-row').forEach(function (r) {
                var show = q === '' || r.getAttribute('data-label').indexOf(q) !== -1;
                r.style.display = show ? '' : 'none';
                if (show) { shown = true; }
            });
            g.style.display = shown ? '' : 'none';
            if (q !== '' && shown) { g.classList.remove('collapsed'); }
            if (shown) { any = true; }
        });
        document.getElementById('rm_empty').style.display = any ? 'none' : 'block';
    });

    window.RightsMatrix = {
        fill: function (matrix) {
            matrix = matrix || {};
            cbs().forEach(function (c) {
                var mod = c.closest('.rm-row').getAttribute('data-module');
                c.checked = !!(matrix[mod] && matrix[mod][c.getAttribute('data-act')]);
            });
            refresh();
        },
        count: function () { return root.querySelectorAll('.rm-row.is-on').length; },
        setLocked: function (on) { root.classList.toggle('is-locked', !!on); }
    };
    refresh();
})();
</script>
