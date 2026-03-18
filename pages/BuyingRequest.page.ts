import { Page, Locator, FrameLocator } from '@playwright/test';

export class BuyingRequestPage {

  readonly page: Page;

  readonly name: Locator;
  readonly suggestclick:Locator;
  readonly okClick:Locator;
  readonly requirementDetails:FrameLocator;
  readonly uploadFile: Locator;
  readonly selectQuantity: Locator;
  readonly expiry_date: Locator;
  readonly email: Locator;
  readonly trade_info: Locator;
  readonly phone: Locator;
  readonly product: Locator;
  readonly quantity: Locator;
  readonly submitBtn: Locator;
  readonly supplier_location:Locator;
  readonly source_freq: Locator;
  readonly annual_purchase: Locator;
  readonly selectAnnualPurchasevalue: Locator;
  readonly preferedName: Locator;
  readonly unitPrice: Locator;
  readonly selectCurrecncy: Locator;
  readonly payment: Locator; 
  readonly portname: Locator;
  readonly contactPerson: Locator;
  readonly contactperMailID:Locator;
  readonly buttonsubmit: Locator;
  readonly productname_validation: Locator;
  //readonly quantityERR: Locator;
 

  constructor(page: Page) {
    this.page = page;

    this.name = page.locator("//input[@id='product_name']");
    this.productname_validation = page.locator("(//div[@class='labelWrap'])[3]");
    this.suggestclick = page.locator("//label[@id='key_1']");
    this.okClick = page.locator("(//div[@class='left']/following::input[@value='OK'])[1]");
    this.requirementDetails = page.frameLocator("#description_ifr");
    this.uploadFile = page.locator("(//input[@type='file'])[1]");
    //this.quantityERR = page.locator("//input[@name='estiorderquantity']/following::div[2]");
    this.quantity = page.locator('//input[@placeholder="Quantity"]');
    this.selectQuantity = page.locator("//select[@name='eoqunit']"); 
    this.expiry_date = page.locator("//input[@name='servexp_date']");
    this.trade_info = page.locator("//a[@data-target='pDmoreDetW']");
    this.supplier_location = page.locator("(//select[@name='req_supplier_loc[]'])[1]");
    this.email = page.locator('#email');
    this.phone = page.locator('#phone');
    this.product = page.locator('#product');
    this.source_freq = page.locator("//select[@name='sourcingFreq']");
    this.annual_purchase = page.locator("//input[@name='apvmaxperunit']");
    this.selectAnnualPurchasevalue = page.locator("(//select[@name='request_annul_max_purchase_unit'])[1]");
    this.submitBtn = page.locator("button[type='submit']");
    this.preferedName= page.locator("//input[@name='brandname']");
    this.unitPrice = page.locator("//input[@placeholder='Unit Price']");
    this.selectCurrecncy = page.locator("//select[@name='pupmaxperunitcurrency']");
    this.payment = page.locator("(//label[normalize-space()='Cheque'])[1]");
    this.portname = page.locator("//input[@placeholder='Port Name']");
    this.contactPerson = page.locator("//input[@name='prd_first_name']");
    this.contactperMailID = page.locator("//input[contains(@name, 'prd_email_id')]");
    this.buttonsubmit = page.locator("(//a[normalize-space()='Submit'])[1]");
    
  }

  async goto() {
    await this.page.goto('https://staging.pepagora.com/post/buyingRequest');
  }

  async fillForm(name:string,phone:string,product:string) {
    await this.productname_validation.click();
    await this.quantity.click();
    //await this.quantityERR.click();

    
    await this.name.fill(name);
    await this.page.keyboard.press('Enter');
    await this.suggestclick.click();
     await this.okClick.click();
    await this.requirementDetails.locator('body').fill("Looking to purchase 100 cotton T-shirts for retail sale.");
    await this.uploadFile.setInputFiles('C:/Users/Vignesh/Downloads/Sample_Image.jpg'); 
    await this.quantity.fill("500");
    await this.expiry_date.click();
    await this.page.locator("//a[text()='25']").click();
    await this.trade_info.click();
    
    await this.supplier_location.selectOption({ label: 'India' })
   await this.selectQuantity.selectOption({ label: 'Pieces' });
   await this.source_freq.selectOption({label: 'Weekly'});
   await this.annual_purchase.fill("1");
   await this.selectAnnualPurchasevalue.selectOption({label: 'Tons'});
    await this.preferedName.fill("Dhanapal");
   await this.unitPrice.type("399");
   await this.selectCurrecncy.selectOption({label: 'USD'});

    
    await this.payment.click();
    await this.portname.fill("Mumbai");
    await this.contactPerson.fill("Depak");
    await this.contactperMailID.fill("dhanapalsp26@gmial.com");
    await this.buttonsubmit.click();

 



  }

  // async submit() {
  //   await this.submitBtn.click();
  // }

}