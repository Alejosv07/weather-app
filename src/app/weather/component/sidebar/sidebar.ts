import { Component } from '@angular/core';
import { SidebarLogo } from "./sidebar-logo/sidebar-logo";
import { SidebarNavItems } from "./sidebar-nav-items/sidebar-nav-items";

@Component({
  selector: 'app-sidebar',
  imports: [SidebarLogo, SidebarNavItems],
  templateUrl: './sidebar.html',
  styles: ``,
})
export class Sidebar {

}
