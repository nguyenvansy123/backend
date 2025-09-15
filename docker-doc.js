/**
 * https://docs.docker.com/reference/cli/docker/
 * 
 * IMAGE ----------------------------------------------------------------
 * 
 * docker build tạo image: 
 *    - docker build -t image-be_cyber_media .
 * 
 * IMGAE LIST
 *    - docker image ls
 *    - docker image list
 * 
 * IMGAE REMOVE
 *    - docker image remove id_ten_imgae
 *    - docker image remove -f image-be_cyber_media  && docker build -t image-be_cyber_media .
 *       - remove và build lại
 * 
 * CONTAINER ----------------------------------------------------------------
 * Container run:
 *    - docker run -d -p 3070:3069 --name cons-be_cyber_media image-be_cyber_media
 * 
 * Container list:
 *    - docker container ls
 *    - docker container list
 *    - docker ps      => câu lệnh các lập trình viên hay dùng
 *       - Lấy ra tất cả container ĐANG ONLINE
 *    
 *    - docker ps -a
 *       - Lấy ra tất cả container ĐANG ONLINE và OFFLINE
 * 
 * Container Restart:
 *    - docker container restart id_name_container
 * 
 * TERMINAL:
 *    - docker logs id_ten_container
 * 
 * Tìm địa chỉ ip của một container (LƯU Ý TRONG MÔI TRƯỜNG DOCKER)
 *    - docker inspect -f '{{range.NetworkSettings.Networks}}{{.IPAddress}}{{end}}' id_name_DB_SQL_container
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 */