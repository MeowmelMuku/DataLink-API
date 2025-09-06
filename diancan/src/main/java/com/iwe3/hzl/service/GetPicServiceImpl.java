package com.iwe3.hzl.service;

import com.iwe3.hzl.dao.GetPicDao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class GetPicServiceImpl implements GetPicService {
    @Autowired
    private GetPicDao getPicDao;

    @Override
    public String getPic() {
        return getPicDao.getPic();  // 从数据库获取图片地址
    }
}