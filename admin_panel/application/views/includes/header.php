<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no"> 
<title><?php echo (isset($page_title) ? ucwords($page_title) : ""); ?>  </title>
<meta property="og:url" content="https://synergyhospital.co.in" />
<meta property="og:type" content="website" />
<meta content='Synergy Superspeciality Hospital, Rajkot' property='og:title'/>
<meta content='Synergy Superspeciality Hospital, Rajkot' property='og:description'/>
<meta property="og:image" content="https://synergyhospital.co.in/assets/images/synergy-logo-2.jpg" />
<link rel="shortcut icon" href="<?php echo $favicon = $this->config->item('front_url') . "assets/images/favicon.png"; ?>" type="image/x-icon">
<link rel="icon" href="<?php echo $favicon = $this->config->item('front_url') . "assets/images/favicon.png"; ?>" type="image/x-icon">      
<link href="<?php echo base_url(); ?>assets/libs/datatables.net-bs5/css/dataTables.bootstrap5.min.css" rel="stylesheet" type="text/css">
<link href="<?php echo base_url(); ?>assets/libs/datatables.net-responsive-bs5/css/responsive.bootstrap5.min.css" rel="stylesheet" type="text/css">
<link href="<?php echo base_url(); ?>assets/libs/datatables.net-fixedheader-bs5/css/fixedHeader.bootstrap5.min.css" rel="stylesheet" type="text/css">
<link rel="stylesheet" href="<?php echo base_url(); ?>assets/libs/sweetalert2/sweetalert2.min.css">
<link rel="stylesheet" href="<?php echo base_url(); ?>assets/libs/simplebar/simplebar.min.css">
<link href="<?php echo base_url(); ?>assets/css/bootstrap.min.css" id="bootstrap-style" rel="stylesheet" type="text/css">
<link href="<?php echo base_url(); ?>assets/css/icons.min.css" rel="stylesheet" type="text/css">
<link href="<?php echo base_url(); ?>assets/css/dropzone.css" rel="stylesheet" type="text/css">
<link href="<?php echo base_url(); ?>assets/css/app.min.css" id="app-style" rel="stylesheet" type="text/css">
<script type="text/javascript">
    var BASEURL = "<?php echo base_url(); ?>";
    var CONTROLLER = "<?php echo (isset($controller) ? ucwords($controller) : ""); ?>";
</script>
</head>
<body>
<div id="layout-wrapper">
    <header id="page-topbar">
        <div class="navbar-header">
            <div class="navbar-logo-box">
                <a href="index.html" class="logo logo-dark">
                    <span class="logo-sm">
                        <img src="<?php echo $this->config->item('front_url'); ?>assets/images/synergy-logo-2.jpg" height="22">
                    </span>
                    <span class="logo-lg">
                        <img src="<?php echo $this->config->item('front_url'); ?>assets/images/admin-logo.jpg" height="40">
                    </span>
                </a>
                <a href="index.html" class="logo logo-light">
                    <span class="logo-sm">
                        <img src="<?php echo $this->config->item('front_url'); ?>assets/images/synergy-logo-2.jpg" alt="logo-sm-light" height="22">
                    </span>
                    <span class="logo-lg">
                        <img src="<?php echo $this->config->item('front_url'); ?>assets/images/admin-logo.jpg" alt="logo-light" height="20">
                    </span>
                </a>
                <button type="button" class="btn btn-icon top-icon sidebar-btn" id="sidebar-btn" aria-label="Toggle navigation"><i class="mdi mdi-menu-open align-middle fs-17"></i></button>
                <button type="button" class="btn btn-icon top-icon sidebar-horizontal-btn d-none" aria-label="Toggle navigation"><i class="mdi mdi-menu align-middle fs-17"></i></button>
            </div>
            <div class="d-flex justify-content-between menu-sm px-4 ms-auto">
                <div class="d-flex align-items-center gap-2"> 
                </div>
                <div class="d-flex align-items-center gap-3">
                    <div class="mt-2 pt-1">  
                        <div class="alert alert-success alert-dismissible" style="display:none">
                            <div class="alert-icon"><i class="mdi mdi-check-all mr-2"></i></div>
                            <div class="alert-content">
                                <span class="alert-success-msg"></span>
                            </div>
                            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                        </div> 
                        <div class="alert alert-danger alert-dismissible" style="display:none">
                            <div class="alert-icon"><i class="mdi mdi-block-helper mr-2"></i></div>
                            <div class="alert-content">
                                <span class="alert-danger-msg"></span>
                            </div>
                            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                        </div> 
                    </div>
                    <div class="dropdown d-inline-block ps-3 ms-2 border-start admin-user-info">
                        <button type="button" aria-label="profile" class="btn btn-sm p-0" id="page-header-user-dropdown" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                            <span class="avatar avatar-xs p-1 d-inline-block">
                                <img src="<?php echo base_url(); ?>assets/images/synergy-logo-2.jpg" class="img-fluid">
                            </span>
                            <span class="d-none d-xl-inline-block ms-1 fw-semibold fs-14 admin-name"> Synergy Superspeciality Hospital</span>
                            <i class="mdi mdi-chevron-down align-middle fs-16 d-none d-xl-inline-block"></i>
                        </button>
                        <div class="dropdown-menu dropdown-menu-lg dropdown-menu-end dropdown-menu-animated overflow-hidden py-0">
                            <div class="card mb-0">
                                <div class="card-header">
                                    <div class="rich-list-item w-100 p-0">
                                        <div class="rich-list-prepend">
                                            <span class="rounded avatar-sm p-1 bg-body d-flex">
                                                <img src="<?php echo base_url(); ?>assets/images/synergy-logo-2.jpg" class="img-fluid">
                                            </span>
                                        </div>
                                        <div class="rich-list-content">
                                            <h3 class="rich-list-title fs-13 mb-1">Synergy Superspeciality Hospital</h3>
                                            <span class="rich-list-subtitle"><?php echo $this->session->userdata('username'); ?></span>
                                        </div>
                                    </div>
                                </div> 
                                <div class="card-footer card-footer-bordered rounded-0 border-top text-end"><a href="<?php echo base_url('logout'); ?>" class="btn btn-label-danger">Sign Out</a></div> 
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header> 
    <div class="sidebar-backdrop" id="sidebar-backdrop"></div>
    <div class="sidebar-left vertical-sidebar">
    
        <div class="sidebar-slide h-100">
      <div id="sidebar-menu">
    <ul class="left-menu list-unstyled" id="side-menu"> 
        <!-- <li>
            <a href="<?php echo base_url('dashboard'); ?>">
                <i class="mdi mdi-compass-outline"></i>
                <span>Dashboard</span>
            </a>
        </li>    -->
        
        <?php
        $this->load->helper('permission');
        $perm_modules = permission_modules();
        // [icon, label, module_key|null, children[module_key,...]]
        $menu = array(
            array('mdi-image-multiple-outline', 'Slider ', 'slider', array()),
            array('mdi-information-outline', 'About Us', NULL, array('about_management', 'about_facilities')),
            array('mdi-star-outline', 'Specialities', 'specialities', array()),
            array('mdi-doctor', 'Doctors', 'doctors', array()),
            array('mdi-image-multiple', 'Gallery', NULL, array('gallery_image_category', 'gallery_image', 'gallery_event_category', 'gallery_event', 'gallery_video_category', 'gallery_video')),
            array('mdi-medical-bag', 'Services', NULL, array('services_health_package', 'services_equipment', 'services_equipment_image')),
            array('mdi-newspaper', 'News & Events', NULL, array('news_events', 'certificates', 'awards', 'press_release', 'text_testimonials', 'video_testimonials', 'bmw_reports', 'quality_indicators')),
            array('mdi-post-outline', 'Blog', 'blogs', array()),
            array('mdi-hospital-building', 'Peripheral OPDs', 'peripheral_opds', array()),
            array('mdi-briefcase-outline', 'Career', 'career', array()),
            array('mdi-file-account-outline', 'Apply for Job', 'apply_job', array()),
            array('mdi-cog-outline', 'Extra', NULL, array('tpa', 'admin_email_format', 'email_format', 'email_notification', 'site_settings')),
            array('mdi-email-outline', 'Email', NULL, array('book_appointments', 'book_health_checkups', 'get_estimate')),
            array('mdi-star-outline', 'Star Synergy Special', 'star_synergy', array()),
        );
        foreach ($menu as $item) {
            list($icon, $label, $key, $children) = $item;
            if ($key !== NULL) {
                if (!user_can($key)) { continue; }
                echo '<li><a href="' . base_url($perm_modules[$key][2]) . '"><i class="mdi ' . $icon . '"></i><span>' . $label . '</span></a></li>';
                continue;
            }
            $visible = array();
            foreach ($children as $ck) { if (user_can($ck)) { $visible[] = $ck; } }
            if (!$visible) { continue; }
            echo '<li><a href="javascript:void(0);" class="has-arrow"><i class="mdi ' . $icon . '"></i><span>' . $label . '</span></a><ul class="sub-menu"><li class="flyout-title">' . htmlspecialchars($label) . '</li>';
            foreach ($visible as $ck) {
                echo '<li><a href="' . base_url($perm_modules[$ck][2]) . '">' . htmlspecialchars($perm_modules[$ck][0]) . '</a></li>';
            }
            echo '</ul></li>';
        }
        if (user_is_admin()) {
            echo '<li><a href="javascript:void(0);" class="has-arrow"><i class="mdi mdi-account-key-outline"></i><span>User Management</span></a><ul class="sub-menu"><li class="flyout-title">User Management</li>'
               . '<li><a href="' . base_url('users') . '">Users</a></li>'
               . '<li><a href="' . base_url('roles') . '">Roles</a></li>'
               . '</ul></li>';
        }
        ?>
    </ul>
</div>
<style>  

.vertical-sidebar {
    /* the sidebar starts below the top bar, so it must not be 100vh high (the last menu items were cut off) */
    height: calc(100vh - var(--bs-app-header-height, 4.0625rem));
}
.sidebar-slide {
    height: 100%;
    overflow-y: auto;
    overflow-x: hidden;
    padding-bottom: 24px;
}
#side-menu { padding-bottom: 40px !important; }

/* Sign Out button (top-right dropdown) */
.admin-user-info .btn-label-danger {
    background: #fdecec;
    color: #dc3545;
    border: 1px solid transparent;
    font-weight: 600;
}
.admin-user-info .btn-label-danger:hover,
.admin-user-info .btn-label-danger:focus,
.admin-user-info .btn-label-danger:active {
    background: #dc3545 !important;
    border-color: #dc3545 !important;
    color: #fff !important;
}
.sidebar-slide::-webkit-scrollbar {
    width: 6px;
}
.sidebar-slide::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3);
    border-radius: 10px;
}
.sidebar-slide::-webkit-scrollbar-track {
    background: transparent;   
    
}
 
#side-menu > li.active > a,
#side-menu > li.mm-active > a {
    background-color: #0016A3 !important;
    color: #000 !important;
    font-weight: 600;
}

 
.vertical-sidebar .sub-menu li.active > a,
.vertical-sidebar .sub-menu li.mm-active > a {
    background-color: #0016A3 !important;  
    color: #000000 !important;           
    font-weight: 600;
    border-left: 4px solid #0016A3 ; 
             
}
.vertical-sidebar .sub-menu li a:hover {
    background-color: #e0e0e0 !important;
    color: #000 !important;
}

.vertical-sidebar .sub-menu li a {
    
    color: #000000ff !important;
    font-size: 14px;
    padding-left: 45px;
}
.vertical-sidebar .sub-menu li a:hover {
    
    color: #000000ff !important;
    background: rgba(255, 255, 255, 0.08);
}
.vertical-sidebar .sub-menu li.active > a {
    color: #000000ff !important;
    font-weight: 600;
}

/* ---------- collapsed (icon only) sidebar ---------- */
.sidebar-left #sidebar-menu ul.sub-menu li.flyout-title, .vertical-sidebar .sub-menu li.flyout-title { display: none !important; }
[data-sidebar=small] .sidebar-left { position: fixed !important; }
[data-sidebar=small] .sidebar-slide { overflow-x: hidden; }
[data-sidebar=small] #sidebar-menu > .left-menu { gap: 6px !important; width: 100% !important; }
[data-sidebar=small] .sidebar-left #sidebar-menu > ul > li > a { padding: 9px 10px !important; margin-inline: 14px !important; }
[data-sidebar=small] .sidebar-left #sidebar-menu > ul > li > a i { font-size: 18px !important; }
/* icon must stay visible on hover / active (it was blue-on-blue) */
[data-sidebar=small] .sidebar-left #sidebar-menu > ul > li:hover > a,
[data-sidebar=small] .sidebar-left #sidebar-menu > ul > li.mm-active > a,
[data-sidebar=small] .sidebar-left #sidebar-menu > ul > li.active > a {
    background-color: #0016A3 !important;
    color: #fff !important;
}
[data-sidebar=small] .sidebar-left #sidebar-menu > ul > li:hover > a i,
[data-sidebar=small] .sidebar-left #sidebar-menu > ul > li.mm-active > a i,
[data-sidebar=small] .sidebar-left #sidebar-menu > ul > li.active > a i { color: #fff !important; }
/* pop-out list of the sub modules */
[data-sidebar=small] .sidebar-left #sidebar-menu > ul > li ul.sub-menu {
    min-width: 215px; max-height: calc(100vh - 90px); overflow-y: auto; padding: 8px !important;
    box-shadow: 0 10px 30px rgba(20, 30, 70, .18); border: 1px solid #e3e7f0; z-index: 1100;
}
[data-sidebar=small] .sidebar-left #sidebar-menu ul.sub-menu li.flyout-title {
    display: block !important; padding: 6px 12px 8px; font-weight: 700; font-size: 13px; color: #0016A3;
    border-bottom: 1px solid #e8ecfb; margin-bottom: 4px; pointer-events: none;
}
[data-sidebar=small] .vertical-sidebar .sub-menu li a { padding-left: 14px !important; margin-left: 0 !important; white-space: nowrap; border-radius: 6px; }
[data-sidebar=small] .vertical-sidebar .sub-menu li a::after,
[data-sidebar=small] .vertical-sidebar .sub-menu li a::before { display: none !important; }
[data-sidebar=small] .vertical-sidebar .sub-menu li a:hover { background-color: #eef2ff !important; color: #0016A3 !important; }
[data-sidebar=small] .vertical-sidebar .sub-menu li.active > a,
[data-sidebar=small] .vertical-sidebar .sub-menu li.mm-active > a { background-color: #0016A3 !important; color: #fff !important; border-left: 0; }
#sb-tip {
    position: fixed; z-index: 2000; background: #0016A3; color: #fff; font-size: 13px; font-weight: 600;
    padding: 6px 12px; border-radius: 6px; pointer-events: none; display: none; white-space: nowrap;
    transform: translateY(-50%); box-shadow: 0 6px 18px rgba(20, 30, 70, .25);
}


    </style>
    <script>
(function () {
    var menu = document.getElementById('side-menu');
    if (!menu) { return; }
    var isSmall = function () { return document.documentElement.getAttribute('data-sidebar') === 'small'; };

    // collapsed sidebar: a click on a parent icon must not toggle the (hidden) accordion - the sub modules
    // open as a pop-out on hover. Without this the item stayed "active" but closed after expanding again.
    menu.addEventListener('click', function (e) {
        if (isSmall() && e.target.closest('a.has-arrow')) { e.preventDefault(); e.stopPropagation(); }
    }, true);

    var tip = document.createElement('div'); tip.id = 'sb-tip'; document.body.appendChild(tip);
    function place(li) {
        if (!isSmall()) { return; }
        var r = li.getBoundingClientRect();
        var ul = li.querySelector(':scope > ul.sub-menu');
        if (ul) {
            tip.style.display = 'none';
            ul.style.position = 'fixed';
            var h = ul.offsetHeight, top = Math.min(r.top, Math.max(70, window.innerHeight - h - 12));
            ul.style.top = top + 'px';
        } else {
            var span = li.querySelector(':scope > a span');
            tip.textContent = span ? span.textContent.trim() : '';
            tip.style.left = (r.right + 8) + 'px';
            tip.style.top = (r.top + r.height / 2) + 'px';
            tip.style.display = 'block';
        }
    }
    menu.addEventListener('mouseover', function (e) {
        var li = e.target.closest('#side-menu > li');
        if (li) { place(li); }
    });
    // the pop-out is only positioned by script while the sidebar is collapsed - always clean up afterwards,
    // otherwise the accordion of the expanded sidebar keeps a stray fixed position
    function reset(ul) { ul.style.position = ''; ul.style.top = ''; }
    function resetAll() { menu.querySelectorAll('ul.sub-menu').forEach(reset); tip.style.display = 'none'; }
    menu.addEventListener('mouseleave', resetAll);
    menu.addEventListener('mouseout', function (e) {
        var li = e.target.closest('#side-menu > li');
        var to = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('#side-menu > li') : null;
        if (li && li !== to) {
            var ul = li.querySelector(':scope > ul.sub-menu');
            if (ul) { reset(ul); }
        }
        if (!to) { tip.style.display = 'none'; }
    });

    // when the sidebar is expanded again drop "active" marks of accordions that are not really open
    var btn = document.getElementById('sidebar-btn');
    if (btn) {
        btn.addEventListener('click', function () {
            setTimeout(function () {
                resetAll();
                if (isSmall()) { return; }
                menu.querySelectorAll(':scope > li.mm-active').forEach(function (li) {
                    var ul = li.querySelector(':scope > ul.sub-menu');
                    if (ul && !ul.querySelector('li.mm-active, a.active')) {
                        li.classList.remove('mm-active'); ul.classList.remove('mm-show');
                    }
                });
            }, 50);
        });
    }
})();

document.querySelectorAll('#side-menu .has-arrow').forEach(function(menu){
    menu.addEventListener('click', function(){
        setTimeout(() => {
            menu.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest'
            });
        }, 250);
    });
});
</script>

        </div>
    </div>
    <div class="sidebar-backdrop" id="sidebar-backdrop"></div>
    <div class="main-content">
        <div class="page-content">
            <div class="container-fluid">
                <div class="row">
                    <div class="col-12">
                        <div class="page-title-box d-flex align-items-center justify-content-between">
                            <h3 class="mb-sm-0 h-title-1"><?php echo $page_heading; ?></h3>
                            <nav aria-label="breadcrumb" class="page-title-right">
                                <ol class="breadcrumb border-0">
                                    <li class="breadcrumb-item"><a href="<?php echo base_url("#"); ?>">Dashboard</a></li>
                                    <li class="breadcrumb-item active" aria-current="page"><?php echo $page_heading; ?></li>
                                </ol>
                            </nav>
                        </div>
                    </div>
                </div>

<?php
// Hide Add / Edit / Delete buttons the logged-in user has no right for (the server enforces it as well).
$cur_module = permission_module_for_controller($this->router->fetch_class());
if (!user_is_admin() && $cur_module !== NULL):
    $rights = user_rights_for_module($cur_module);
?>
<style>
<?php if (!$rights['add']): ?>#cb-add, .add_btn, [onclick*="add_data"], a[href$="/add"]:not(.keep) { display: none !important; }<?php endif; ?>
<?php if (!$rights['edit']): ?>.edit_btn, [onclick*="edit_data"], .active-btn, .deactive-btn { pointer-events: none !important; }
.edit_btn, [onclick*="edit_data"] { display: none !important; }<?php endif; ?>
<?php if (!$rights['delete']): ?>.delete_btn, [onclick*="delete_data"] { display: none !important; }<?php endif; ?>
</style>
<?php endif; ?>
