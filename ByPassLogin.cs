public ActionResult ByPassLogin()
{
  try
  {
    if (Request.QueryString["UserId"] != null && Request.QueryString["SessionId"] != null && Request["Calling_App"] != null && Request["Target_App"] != null && Request["Link"] != null)
    {
      string Userid = Request.QueryString["UserId"].ToStrVal();
      string SessionId = Request.QueryString["SessionId"].ToStrVal();
      //string BackOfficeURL = Request["BackOfficeUrl"].ToStrVal();
      string Calling_App = Request["Calling_App"].ToStrVal();
      string Target_App = Request["Target_App"].ToStrVal();
      string Link = Request["Link"].ToStrVal();
      ModelAPIHandler ValidateURL = new ModelAPIHandler();
      string URL = "https://trade.smcindiaonline.com/inetnet/ValidateBackOffice.aspx?UserId=" + Userid + "&SessionId=" + SessionId + "&Target_App=" + Target_App + "&Link=" + Link + "&Calling_App=" + Calling_App;
      string Data = ValidateURL.CallRestAPI(URL);
      //string Data = System.IO.File.ReadAllText(@"C:\temp\test.txt");
      string xmlResponse = Data.Substring(0, Data.LastIndexOf("</Response>") + 11);
      XmlDocument xmlDoc = new XmlDocument();
      xmlDoc.LoadXml(xmlResponse.Trim().Replace('\n', ' ').Trim().Replace('\r', ' ').Trim());
      string xpath = "Response/Code";
      var nodes = xmlDoc.SelectNodes(xpath);
      string valuedata = nodes[0].InnerText;
      if (valuedata.ToStrVal().Trim() == "10000")
      {
          LoginModel login = new LoginModel();
          login.UserName = Userid;
          login.Password = login.GetPassword(Userid);
          login.UserType = "C";
          if (login.ValidateUser())
          {
              Session["UserId"] = login.UserName.ToUpper();
              Session["UserType"] = login.UserType;
              Session["Name"] = "";
              Session["Height"] = Request.Browser.ScreenPixelsHeight;
              //int.Parse(login.Height) - 65;
              Session["Width"] = Request.Browser.ScreenPixelsWidth;
              //login.Width;
              Session["familyList"] = null;
              DataTable dt = login.getGroupwithName();
              if (dt != null && dt.Rows.Count > 0)
              {
                List<LstFamily> lstFamily = (from DataRow row in dt.Rows
                                              select
                  new LstFamily()
                  {
                    Code = row["ACCOUNT"].ToString(),
                    Name = row["NAME"].ToString(),
                    Group2 = row["GROUP2"].ToString(),
                    Group3 = row["GROUP3"].ToString(),
                    PAN = row["PAN"].ToString()
                  }).ToList();
                Session["familyList"] = lstFamily;
                if (Session["ENTITY"].ToString() == "CLIENT")
                {
                  var DataRow = (from DataRow n1 in dt.Rows
                                  where n1.Field<string>("ACCOUNT").ToStrVal().Trim() == Session["UserId"].ToStrVal().Trim()
                                  select n1).SingleOrDefault();
                  Session["Name"] = DataRow["NAME"].ToStrVal();
                  if (DataRow["group3"].ToStrVal().Trim().ToUpper() == "BHAGYA")
                  {
                    Session["manuChk"] = dt.Rows[0]["group3"].ToStrVal();
                  }
                  else
                  {
                    Session["manuChk"] = null;
                  }
                }
                else
                {
                  Session["Name"] = Session["UserId"];
                }
              }
              if (Session["ENTITY"].ToString() == "CLIENT")
              {
                if (Target_App == "51")
                {
                    return RedirectToAction("Index", "Report");
                }
                else if (Target_App == "52")
                {
                    return RedirectToAction("PayOnline", "UPIPAY");
                }
                else if (Target_App == "53")
                {
                    return RedirectToAction("Index", "IPO");
                }
                else if (Target_App == "54")
                {
                  string dtt = DateTime.UtcNow.ToString("ddMMyyyy").Trim();
                  string hour = DateTime.Now.Hour.ToString();
                  string minute = DateTime.Now.Minute.ToString();
                  string second = DateTime.Now.Second.ToString();
                  string dttimeformat = dtt + hour + minute + second.Trim();
                  string encrypteddata = CryptoEngine.encrypt(dt.Rows[0]["PAN"].ToString().Trim() + "|".Trim() + dttimeformat.ToString().Trim(), "@smcltd").Trim();
                  //live
                  //return Redirect("https://smceasyinvest.com/?cusid =" + encrypteddata.Trim());
                  //uat
                  string pth = "https://smceasyinvest.com/Login.aspx?cusid=&quot; + encrypteddata.Trim();
                  return Redirect(pth);
                  //  return Redirect("https://smceasyinvest.com");
                }
                else if (Target_App == "55")
                {
                  return RedirectToAction("Holding", "Edis");
                }
                else if (Target_App == "56")
                {
                  return RedirectToAction("Index", "EPledge/Index");
                }
                else
                {
                  // return Redirect("https://portfolio.smcindiaonline.net:8089/login");
                  return Redirect("https://smceasyinvest.com");
                }
                //else
                //{
                //    return Redirect("https://portfolio.smcindiaonline.net:8089/login");
                //}
              }
              else
              {
                return RedirectToAction("Index", "Dashboard");
              }
          }
          else
          {
            return Redirect("https://portfolio.smcindiaonline.net:8089/login");
          }
      }
      else
      {
        return Redirect("https://portfolio.smcindiaonline.net:8089/login");
      }
    }
    else
    {
      return Redirect("https://portfolio.smcindiaonline.net:8089/login");
    }
  }
  catch (Exception ex)
  {
    return Redirect("https://portfolio.smcindiaonline.net:8089/login");
  }
}