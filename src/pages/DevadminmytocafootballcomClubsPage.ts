import { Page, Locator } from '@playwright/test';


export class DevadminmytocafootballcomClubsPage {

  constructor(private page: Page) {}

  async visit(): Promise<void> {
    await this.page.goto('https://dev-admin.my.tocafootball.com/clubs/67615392357d30497aa9cba3/teams/6656c39c13fd8f268652d0a7');
  }

  async getAllTestTeamJtb1qiLink(): Promise<Locator> {
    return this.page.locator('a');
  }

  async getTestTeamJtb1qiLinkAt(index: number): Promise<Locator> {
    return this.page.locator('a').nth(index);
  }

  async waitTestTeamJtb1qiLinkAt(index: number, timeout: number = 5000): Promise<void> {
    await this.page.locator('a').nth(index).waitFor({ state: 'visible', timeout });
  }

  async clickTestTeamJtb1qiLinkAt(index: number): Promise<void> {
    await this.page.locator('a').nth(index).click();
  }

  async getAllTestTeamJtb1qiLink2(): Promise<Locator> {
    return this.page.locator('#root .active');
  }

  async getTestTeamJtb1qiLink2At(index: number): Promise<Locator> {
    return this.page.locator('#root .active').nth(index);
  }

  async waitTestTeamJtb1qiLink2At(index: number, timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .active').nth(index).waitFor({ state: 'visible', timeout });
  }

  async clickTestTeamJtb1qiLink2At(index: number): Promise<void> {
    await this.page.locator('#root .active').nth(index).click();
  }

  async getAllTestTeamJtb1qi(): Promise<Locator> {
    return this.page.locator('#root .dropdown-content.p-2.bg-slate-800.text-white.z-50.w-52');
  }

  async getTestTeamJtb1qiAt(index: number): Promise<Locator> {
    return this.page.locator('#root .dropdown-content.p-2.bg-slate-800.text-white.z-50.w-52').nth(index);
  }

  async waitTestTeamJtb1qiAt(index: number, timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .dropdown-content.p-2.bg-slate-800.text-white.z-50.w-52').nth(index).waitFor({ state: 'visible', timeout });
  }

  async getTestTeamJtb1qiLink3(): Promise<Locator> {
    return this.page.locator('#root .flex');
  }

  async waitTestTeamJtb1qiLink3(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .flex').waitFor({ state: 'visible', timeout });
  }

  async clickTestTeamJtb1qiLink3(): Promise<void> {
    await this.page.locator('#root .flex').click();
  }

  async getTestTeamJtb1qi2(): Promise<Locator> {
    return this.page.locator('#root .ml-4.font-medium.italic.text-sky-400');
  }

  async waitTestTeamJtb1qi2(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .ml-4.font-medium.italic.text-sky-400').waitFor({ state: 'visible', timeout });
  }

  async getTestTeamJtb1qi3(): Promise<Locator> {
    return this.page.locator('#root .navbar-end');
  }

  async waitTestTeamJtb1qi3(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .navbar-end').waitFor({ state: 'visible', timeout });
  }

  async getTestTeamJtb1qi4(): Promise<Locator> {
    return this.page.locator('#root .mr-4');
  }

  async waitTestTeamJtb1qi4(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .mr-4').waitFor({ state: 'visible', timeout });
  }

  async getTestTeamJtb1qi5(): Promise<Locator> {
    return this.page.locator('#root .location-select.dropdown.dropdown-end');
  }

  async waitTestTeamJtb1qi5(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .location-select.dropdown.dropdown-end').waitFor({ state: 'visible', timeout });
  }

  async getPreProd(): Promise<Locator> {
    return this.page.locator('#root .btn.btn-neutral.m-1.text-white.normal-case');
  }

  async waitPreProd(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .btn.btn-neutral.m-1.text-white.normal-case').waitFor({ state: 'visible', timeout });
  }

  async getTestTeamJtb1qi6(): Promise<Locator> {
    return this.page.locator('#root .dropdown-content.menu.p-2.shadow.bg-slate-800.text-white.rounded-box.w-52');
  }

  async waitTestTeamJtb1qi6(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .dropdown-content.menu.p-2.shadow.bg-slate-800.text-white.rounded-box.w-52').waitFor({ state: 'visible', timeout });
  }

  async getTestTeamJtb1qi7(): Promise<Locator> {
    return this.page.locator('#root .dropdown.dropdown-end');
  }

  async waitTestTeamJtb1qi7(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .dropdown.dropdown-end').waitFor({ state: 'visible', timeout });
  }

  async getRootBs(): Promise<Locator> {
    return this.page.locator('#root .btn.btn-neutral.btn-circle.avatar.placeholder');
  }

  async waitRootBs(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .btn.btn-neutral.btn-circle.avatar.placeholder').waitFor({ state: 'visible', timeout });
  }

  async getRootBs2(): Promise<Locator> {
    return this.page.locator('#root .bg-neutral-focus.text-neutral-content.w-10.rounded-full');
  }

  async waitRootBs2(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .bg-neutral-focus.text-neutral-content.w-10.rounded-full').waitFor({ state: 'visible', timeout });
  }

  async getRootBs3(): Promise<Locator> {
    return this.page.locator('#root .text-xs');
  }

  async waitRootBs3(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .text-xs').waitFor({ state: 'visible', timeout });
  }

  async getTestTeamJtb1qi8(): Promise<Locator> {
    return this.page.locator('#root .menu.menu-compact.dropdown-content.mt-3.p-2.shadow.bg-slate-800.text-white.rounded-box.w-52');
  }

  async waitTestTeamJtb1qi8(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .menu.menu-compact.dropdown-content.mt-3.p-2.shadow.bg-slate-800.text-white.rounded-box.w-52').waitFor({ state: 'visible', timeout });
  }

  async getTestTeamJtb1qi9(): Promise<Locator> {
    return this.page.locator('#root .main-content-header.p-4.bg-white');
  }

  async waitTestTeamJtb1qi9(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .main-content-header.p-4.bg-white').waitFor({ state: 'visible', timeout });
  }

  async getTestTeamJtb1qi10(): Promise<Locator> {
    return this.page.locator('#root .flex.justify-between.items-center');
  }

  async waitTestTeamJtb1qi10(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .flex.justify-between.items-center').waitFor({ state: 'visible', timeout });
  }

  async getTestTeamJtb1qi11(): Promise<Locator> {
    return this.page.locator('#root .flex.text-heading');
  }

  async waitTestTeamJtb1qi11(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .flex.text-heading').waitFor({ state: 'visible', timeout });
  }

  async getTestTeamJtb1qiButton(): Promise<Locator> {
    return this.page.locator('#root .mr-4.btn.btn-ghost.btn-sm');
  }

  async waitTestTeamJtb1qiButton(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .mr-4.btn.btn-ghost.btn-sm').waitFor({ state: 'visible', timeout });
  }

  async clickTestTeamJtb1qiButton(): Promise<void> {
    await this.page.locator('#root .mr-4.btn.btn-ghost.btn-sm').click();
  }

  async getTestTeamJtb1qi12(): Promise<Locator> {
    return this.page.locator('#root .flex.gap-2');
  }

  async waitTestTeamJtb1qi12(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .flex.gap-2').waitFor({ state: 'visible', timeout });
  }

  async getAllTestTeamJtb1qiButton2(): Promise<Locator> {
    return this.page.locator('#root .btn.btn-primary');
  }

  async getTestTeamJtb1qiButton2At(index: number): Promise<Locator> {
    return this.page.locator('#root .btn.btn-primary').nth(index);
  }

  async waitTestTeamJtb1qiButton2At(index: number, timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .btn.btn-primary').nth(index).waitFor({ state: 'visible', timeout });
  }

  async clickTestTeamJtb1qiButton2At(index: number): Promise<void> {
    await this.page.locator('#root .btn.btn-primary').nth(index).click();
  }

  async getAddCoach(): Promise<Locator> {
    return this.page.locator('[data-test-id="add-coach"]');
  }

  async waitAddCoach(timeout: number = 5000): Promise<void> {
    await this.page.locator('[data-test-id="add-coach"]').waitFor({ state: 'visible', timeout });
  }

  async getTeamColor(): Promise<Locator> {
    return this.page.locator('[data-test-id="add-coach"] .text-primary.text-lg.font-bold.text-center.mt-4');
  }

  async waitTeamColor(timeout: number = 5000): Promise<void> {
    await this.page.locator('[data-test-id="add-coach"] .text-primary.text-lg.font-bold.text-center.mt-4').waitFor({ state: 'visible', timeout });
  }

  async getTeamColor2(): Promise<Locator> {
    return this.page.locator('[data-test-id="add-coach"] .w-full.max-w-sm.mt-4.flex.flex-col.items-center');
  }

  async waitTeamColor2(timeout: number = 5000): Promise<void> {
    await this.page.locator('[data-test-id="add-coach"] .w-full.max-w-sm.mt-4.flex.flex-col.items-center').waitFor({ state: 'visible', timeout });
  }

  async getAllInviteNewCoach(): Promise<Locator> {
    return this.page.locator('[data-test-id="add-coach"] .form-control.justify-start.w-full.flex-row.mb-1');
  }

  async getInviteNewCoachAt(index: number): Promise<Locator> {
    return this.page.locator('[data-test-id="add-coach"] .form-control.justify-start.w-full.flex-row.mb-1').nth(index);
  }

  async waitInviteNewCoachAt(index: number, timeout: number = 5000): Promise<void> {
    await this.page.locator('[data-test-id="add-coach"] .form-control.justify-start.w-full.flex-row.mb-1').nth(index).waitFor({ state: 'visible', timeout });
  }

  async getAllInviteNewCoachInput(): Promise<Locator> {
    return this.page.locator('[data-test-id="add-coach"] .radio.radio-primary.mr-2');
  }

  async getInviteNewCoachInputAt(index: number): Promise<Locator> {
    return this.page.locator('[data-test-id="add-coach"] .radio.radio-primary.mr-2').nth(index);
  }

  async waitInviteNewCoachInputAt(index: number, timeout: number = 5000): Promise<void> {
    await this.page.locator('[data-test-id="add-coach"] .radio.radio-primary.mr-2').nth(index).waitFor({ state: 'visible', timeout });
  }

  async clickInviteNewCoachInputAt(index: number): Promise<void> {
    await this.page.locator('[data-test-id="add-coach"] .radio.radio-primary.mr-2').nth(index).click();
  }

  async getTeamColorInput(): Promise<Locator> {
    return this.page.locator('[data-test-id="add-coach"] .input.input-bordered.w-full.max-w-sm');
  }

  async waitTeamColorInput(timeout: number = 5000): Promise<void> {
    await this.page.locator('[data-test-id="add-coach"] .input.input-bordered.w-full.max-w-sm').waitFor({ state: 'visible', timeout });
  }

  async clickTeamColorInput(): Promise<void> {
    await this.page.locator('[data-test-id="add-coach"] .input.input-bordered.w-full.max-w-sm').click();
  }

  async getTeamColor3(): Promise<Locator> {
    return this.page.locator('[data-test-id="add-coach"] .form-control.w-full.mt-4.flex.flex-col.items-center');
  }

  async waitTeamColor3(timeout: number = 5000): Promise<void> {
    await this.page.locator('[data-test-id="add-coach"] .form-control.w-full.mt-4.flex.flex-col.items-center').waitFor({ state: 'visible', timeout });
  }

  async getTeamColorSelect(): Promise<Locator> {
    return this.page.locator('[data-test-id="add-coach"] .select.select-bordered.w-full.max-w-sm');
  }

  async waitTeamColorSelect(timeout: number = 5000): Promise<void> {
    await this.page.locator('[data-test-id="add-coach"] .select.select-bordered.w-full.max-w-sm').waitFor({ state: 'visible', timeout });
  }

  async clickTeamColorSelect(): Promise<void> {
    await this.page.locator('[data-test-id="add-coach"] .select.select-bordered.w-full.max-w-sm').click();
  }

  async getTeamColor4(): Promise<Locator> {
    return this.page.locator('[data-test-id="add-coach"] .modal-action.flex.items-center.justify-center');
  }

  async waitTeamColor4(timeout: number = 5000): Promise<void> {
    await this.page.locator('[data-test-id="add-coach"] .modal-action.flex.items-center.justify-center').waitFor({ state: 'visible', timeout });
  }

  async getTeamColorButton(): Promise<Locator> {
    return this.page.locator('[data-test-id="add-coach"] .btn.btn-primary.pl-16.pr-16');
  }

  async waitTeamColorButton(timeout: number = 5000): Promise<void> {
    await this.page.locator('[data-test-id="add-coach"] .btn.btn-primary.pl-16.pr-16').waitFor({ state: 'visible', timeout });
  }

  async clickTeamColorButton(): Promise<void> {
    await this.page.locator('[data-test-id="add-coach"] .btn.btn-primary.pl-16.pr-16').click();
  }

  async getTeamColorButton2(): Promise<Locator> {
    return this.page.locator('[data-test-id="add-coach"] .btn.pl-16.pr-16');
  }

  async waitTeamColorButton2(timeout: number = 5000): Promise<void> {
    await this.page.locator('[data-test-id="add-coach"] .btn.pl-16.pr-16').waitFor({ state: 'visible', timeout });
  }

  async clickTeamColorButton2(): Promise<void> {
    await this.page.locator('[data-test-id="add-coach"] .btn.pl-16.pr-16').click();
  }

  async getTeamColorInput2(): Promise<Locator> {
    return this.page.locator('#root .input.input-bordered.w-full');
  }

  async waitTeamColorInput2(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .input.input-bordered.w-full').waitFor({ state: 'visible', timeout });
  }

  async clickTeamColorInput2(): Promise<void> {
    await this.page.locator('#root .input.input-bordered.w-full').click();
  }

  async getTeamColor5(): Promise<Locator> {
    return this.page.locator('#root .w-full.mt-4.mb-4');
  }

  async waitTeamColor5(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .w-full.mt-4.mb-4').waitFor({ state: 'visible', timeout });
  }

  async getTeamColorButton3(): Promise<Locator> {
    return this.page.locator('#root .input.input-bordered.w-full.flex.items-center.justify-between.normal-case');
  }

  async waitTeamColorButton3(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .input.input-bordered.w-full.flex.items-center.justify-between.normal-case').waitFor({ state: 'visible', timeout });
  }

  async clickTeamColorButton3(): Promise<void> {
    await this.page.locator('#root .input.input-bordered.w-full.flex.items-center.justify-between.normal-case').click();
  }

  async getTeamColor6(): Promise<Locator> {
    return this.page.locator('#root .text-sm');
  }

  async waitTeamColor6(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .text-sm').waitFor({ state: 'visible', timeout });
  }

  async getTeamColor7(): Promise<Locator> {
    return this.page.locator('#root .modal-box');
  }

  async waitTeamColor7(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .modal-box').waitFor({ state: 'visible', timeout });
  }

  async getTeamColor8(): Promise<Locator> {
    return this.page.locator('#root .font-bold.text-lg.mt-3.mb-3.flex.justify-center.items-center.text-heading');
  }

  async waitTeamColor8(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .font-bold.text-lg.mt-3.mb-3.flex.justify-center.items-center.text-heading').waitFor({ state: 'visible', timeout });
  }

  async getTeamColor9(): Promise<Locator> {
    return this.page.locator('#root .modal-action.flex.items-center.justify-center');
  }

  async waitTeamColor9(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .modal-action.flex.items-center.justify-center').waitFor({ state: 'visible', timeout });
  }

  async getTeamColorButton4(): Promise<Locator> {
    return this.page.locator('#root .btn');
  }

  async waitTeamColorButton4(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .btn').waitFor({ state: 'visible', timeout });
  }

  async clickTeamColorButton4(): Promise<void> {
    await this.page.locator('#root .btn').click();
  }

  async getTeamColor10(): Promise<Locator> {
    return this.page.locator('#root .modal-action.flex-col.items-center.justify-center');
  }

  async waitTeamColor10(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .modal-action.flex-col.items-center.justify-center').waitFor({ state: 'visible', timeout });
  }

  async getTeamColor11(): Promise<Locator> {
    return this.page.locator('#root .mt-4.flex.items-center.justify-between');
  }

  async waitTeamColor11(timeout: number = 5000): Promise<void> {
    await this.page.locator('#root .mt-4.flex.items-center.justify-between').waitFor({ state: 'visible', timeout });
  }

  async getSaveTeamUpdatesButton(): Promise<Locator> {
    return this.page.locator('[data-test-id="save-team-updates"]');
  }

  async waitSaveTeamUpdatesButton(timeout: number = 5000): Promise<void> {
    await this.page.locator('[data-test-id="save-team-updates"]').waitFor({ state: 'visible', timeout });
  }

  async clickSaveTeamUpdatesButton(): Promise<void> {
    await this.page.locator('[data-test-id="save-team-updates"]').click();
  }

  async getViewTeamPlayersLink(): Promise<Locator> {
    return this.page.locator('[data-test-id="view-team-players"]');
  }

  async waitViewTeamPlayersLink(timeout: number = 5000): Promise<void> {
    await this.page.locator('[data-test-id="view-team-players"]').waitFor({ state: 'visible', timeout });
  }

  async clickViewTeamPlayersLink(): Promise<void> {
    await this.page.locator('[data-test-id="view-team-players"]').click();
  }

  async getViewTeamCoachesLink(): Promise<Locator> {
    return this.page.locator('[data-test-id="view-team-coaches"]');
  }

  async waitViewTeamCoachesLink(timeout: number = 5000): Promise<void> {
    await this.page.locator('[data-test-id="view-team-coaches"]').waitFor({ state: 'visible', timeout });
  }

  async clickViewTeamCoachesLink(): Promise<void> {
    await this.page.locator('[data-test-id="view-team-coaches"]').click();
  }


}