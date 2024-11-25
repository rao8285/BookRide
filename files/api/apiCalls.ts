import API from './API';
import {RequestAPI} from './RequestAPI';

const reverseGeoCodeAPI = (latitude: number, longitude: number) => {
  return new Promise((resolve, reject) =>
    RequestAPI.makeRequest(
      'GET',
      // API.GEO_CODE+`?latlng=${latitude}${longitude},`,
      API.GEO_CODE,
      {
        latlng: latitude + ' ' + longitude,
      },
      ({data, errors, status, message}) => {
        if (data) {
          console.log(data.results[0]);
          resolve(data?.results[0]?.formatted_address);
        } else {
          reject('');
        }
      },
    ),
  );
};

const API_CALLS = {
  reverseGeoCodeAPI,
};

export default API_CALLS;
