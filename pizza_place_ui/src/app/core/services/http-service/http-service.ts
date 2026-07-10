import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  constructor(private http: HttpClient) { }

  skip = false;

  public get(url: string, params = null, skip?: boolean) {
    this.skip = skip || false;
    const httpOptions = this.getHttpOptions();
    if (params) {
      url += this.createUrlParam(params);
    }

    const data = this.http.get<any>(url, httpOptions);
    this.skip = false;
    return data;
  }

  public post(url: string, postData: any) {
    this.skip = false;
    const formData = new FormData();
    if (postData) {
      for (const propt in postData) {
        if (propt) {
          formData.append(propt, postData[propt]);
        }
      }
    }
    const httpOptions = this.getHttpOptions();
    const data = this.http.post<any>(url, postData, httpOptions);
    return data;
  }

  public put(url: string, postData: any) {
    this.skip = false;
    const formData = new FormData();
    if (postData) {
      for (const propt in postData) {
        if (propt) {
          formData.append(propt, postData[propt]);
        }
      }
    }
    const httpOptions = this.getHttpOptions();
    const data = this.http.put<any>(url, postData, httpOptions);
    return data;
  }

  public delete(url: string, params = null) {
    this.skip = false;
    const httpOptions = this.getHttpOptions();
    if (params) {
      url += this.createUrlParam(params);
    }
    const data = this.http.delete<any>(url, httpOptions);
    return data;
  }

  private createUrlParam(p: any) {
    let uriStr = "?";
    let counter = 0;
    for (const key of Object.keys(p)) {
      if (counter == 0) {
        uriStr += key + "=";
        if (p[key]) {
          uriStr += p[key];
        }
      } else {
        uriStr += "&" + key + "=";
        if (p[key]) {
          uriStr += p[key];
        }
      }
      counter++;
    }
    return uriStr;
  }

  private getHttpOptions() {
    let Auth_token = sessionStorage.getItem('token');
    const httpHeaders: any = {};
    if (!Auth_token) {
      Auth_token = localStorage.getItem('token')
    }
    if (Auth_token) {
      httpHeaders['Authorization'] = Auth_token;
    }

    const httpOptions = {
      headers: new HttpHeaders(httpHeaders),
    };
    this.checkToken(Auth_token!);
    return httpOptions;
  }

  private checkToken(token: string) {
    if (token) {
      const expiration = (JSON.parse(atob(token.split('.')[1]))).expiration;
      const datetoday = new Date;
      const datestring = String(Date.parse(datetoday.toISOString()))
      const current = datestring.substring(0, datestring.length - 3);
      if (current > expiration) {
        // this.toastService.show('error', 'Authentication', 'Token has expired. Please login again.', 5000);
        localStorage.clear();
        sessionStorage.clear();
        // this.nzModalService.closeAll();
        // this.router.navigate(['/auth']);
      }
    }
  }
}
