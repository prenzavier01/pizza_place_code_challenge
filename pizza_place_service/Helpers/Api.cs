namespace pizza_place_service.Helpers;

public class Api {

  public ErrorResponse FormatError(int statusCode, string statusMessage){
      return ErrorResponse.Response(statusCode, statusMessage);
  }

  public OkResponse FormatOk(string statusMessage, dynamic? statusData, int rowCount){
      return OkResponse.Response(statusMessage, statusData, rowCount);
  }

  public string dateFormatter(String dateString){
      string[] dateArray = dateString.Split('/');
      string yyyy = dateArray[2].Split(' ')[0];
      string MM = dateArray[1];
      string dd = dateArray[0];

      return yyyy + "-" + MM + "-" +dd;
  }
  
}

public class OkResponse
{
    public int status {get;set;}
    public string statusText {get;set;}
    public string message {get;private set;}
    public dynamic data {get;private set;}
    public int count {get;private set;}

    private OkResponse(string statusMessage, dynamic statusData, int rowCount){
        status = 200;
        statusText = "OK";
        message = statusMessage;
        if (statusData != null){
          data = statusData;
        }
        else{
          data = new dynamic[0];
        }
        count = rowCount;
    }

    public static OkResponse Response(string statusMessage, dynamic statusData, int rowCount) {
        return new OkResponse(statusMessage, statusData, rowCount);
    }
}

public class ErrorResponse
{
    public int status {get;private set;}
    public string statusText {get; private set;}
    public string message {get;private set;}
    public Error error {get;private set;}

    private ErrorResponse(int statusCode, string statusMessage){
        status = statusCode;
        statusText = statusCode == 400 ? "Bad Request" : statusCode == 401 ? "Unauthorized" : statusCode == 403 ? "Forbidden" : statusCode == 500 ? "Internal Server Error" : "Bad Request";
        message = statusMessage;
        error = Error.Response(statusCode, statusMessage);
    }

    public static ErrorResponse Response(int statusCode, string statusMessage) {
        return new ErrorResponse(statusCode, statusMessage);
    }
}

public class Error {
    public int code {get; set;}
    public string message {get; set;}

    private Error(int statusCode, string statusMessage){
        code = statusCode;
        message = statusMessage;
    }

    public static Error Response(int statusCode, string statusMessage) {
        return new Error(statusCode, statusMessage);
    }    
}